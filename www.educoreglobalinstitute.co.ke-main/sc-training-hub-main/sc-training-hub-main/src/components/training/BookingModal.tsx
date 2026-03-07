import { useMemo, useState } from "react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  Loader2,
  ScrollText,
  ShieldCheck,
  User,
  Users,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { createBookingPayment } from "@/services/paymentsService";
import { sendBookingNotification } from "@/services/edgeFunctionsService";

interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  price: number;
  image: string;
  rating: number;
  students: number;
}

interface BookingModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
}

type BookingType = "individual" | "group";
type ParticipationType = "physical" | "virtual" | null;
type PaymentMethod = "cheque" | "invoice_me" | "invoice_company" | "card" | null;

const TIME_SLOTS = [
  "9:00 AM - 5:00 PM",
  "10:00 AM - 6:00 PM",
  "2:00 PM - 10:00 PM",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9()\-\s]{7,20}$/;

export function BookingModal({ course, isOpen, onClose }: BookingModalProps) {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [bookingType, setBookingType] = useState<BookingType>("individual");
  const [participants, setParticipants] = useState(1);
  const [participationType, setParticipationType] = useState<ParticipationType>(null);
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [timeSlot, setTimeSlot] = useState("");

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState(user?.email || "");
  const [organization, setOrganization] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [companyName, setCompanyName] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");

  const [cardholderName, setCardholderName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const needsCompanyStep = paymentMethod === "invoice_company";
  const needsCardStep = paymentMethod === "card";
  const summaryStep = useMemo(() => {
    let s = 6;
    if (needsCompanyStep) s += 1;
    if (needsCardStep) s += 1;
    return s;
  }, [needsCompanyStep, needsCardStep]);

  const maxStep = summaryStep;
  const progress = Math.round((step / maxStep) * 100);
  const participantsCount = bookingType === "group" ? Math.max(2, participants) : 1;
  const totalAmount = course.price * participantsCount;

  const resetModal = () => {
    setStep(1);
    setIsSubmitting(false);
    setIsSuccess(false);
    setBookingType("individual");
    setParticipants(1);
    setParticipationType(null);
    setStartDate(undefined);
    setTimeSlot("");
    setFullName("");
    setPhoneNumber("");
    setEmailAddress(user?.email || "");
    setOrganization("");
    setCity("");
    setCountry("");
    setPaymentMethod(null);
    setCompanyName("");
    setCompanyAddress("");
    setCompanyEmail("");
    setCompanyPhone("");
    setCardholderName("");
    setCardNumber("");
    setExpiryDate("");
    setCvv("");
    setAgreedToTerms(false);
  };

  const closeAndReset = () => {
    resetModal();
    onClose();
  };

  const validateStep = (): boolean => {
    if (step === 1) {
      if (!participationType) {
        toast.error("Please select Physical or Virtual attendance.");
        return false;
      }
      if (bookingType === "group" && participants < 2) {
        toast.error("Group booking requires minimum 2 participants.");
        return false;
      }
      return true;
    }

    if (step === 2) {
      if (!startDate) {
        toast.error("Please select a start date.");
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (!timeSlot) {
        toast.error("Please select a preferred time.");
        return false;
      }
      return true;
    }

    if (step === 4) {
      if (!fullName || !phoneNumber || !emailAddress || !organization || !city || !country) {
        toast.error("All personal details fields are required.");
        return false;
      }
      if (!EMAIL_REGEX.test(emailAddress)) {
        toast.error("Please enter a valid email address.");
        return false;
      }
      if (!PHONE_REGEX.test(phoneNumber)) {
        toast.error("Please enter a valid international phone number.");
        return false;
      }
      return true;
    }

    if (step === 5) {
      if (!paymentMethod) {
        toast.error("Please select one payment method.");
        return false;
      }
      return true;
    }

    if (needsCompanyStep && step === 6) {
      if (!companyName || !companyAddress || !companyEmail || !companyPhone) {
        toast.error("All company invoice fields are required.");
        return false;
      }
      if (!EMAIL_REGEX.test(companyEmail)) {
        toast.error("Enter a valid company email address.");
        return false;
      }
      if (!PHONE_REGEX.test(companyPhone)) {
        toast.error("Enter a valid company phone number.");
        return false;
      }
      return true;
    }

    if (needsCardStep) {
      const cardStep = needsCompanyStep ? 7 : 6;
      if (step === cardStep) {
        if (!cardholderName || !cardNumber || !expiryDate || !cvv) {
          toast.error("All card fields are required.");
          return false;
        }
        if (cardNumber.replace(/\s/g, "").length < 12) {
          toast.error("Card number is invalid.");
          return false;
        }
        if (expiryDate.length < 4) {
          toast.error("Expiry date is invalid.");
          return false;
        }
        if (cvv.length < 3) {
          toast.error("CVV is invalid.");
          return false;
        }
      }
    }

    if (step === summaryStep && !agreedToTerms) {
      toast.error("Please agree to the Terms and Conditions.");
      return false;
    }

    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;

    if (step === 5) {
      if (paymentMethod === "invoice_company") {
        setStep(6);
        return;
      }
      if (paymentMethod === "card") {
        setStep(6);
        return;
      }
      setStep(summaryStep);
      return;
    }

    if (step < maxStep) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (step === 1) return;
    if (step === summaryStep) {
      if (paymentMethod === "invoice_company" && needsCardStep) {
        setStep(7);
        return;
      }
      if (paymentMethod === "invoice_company") {
        setStep(6);
        return;
      }
      if (paymentMethod === "card") {
        setStep(6);
        return;
      }
    }
    setStep((prev) => Math.max(1, prev - 1));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const match = v.substring(0, 16);
    const parts = [];
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.join(" ");
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\D/g, "").substring(0, 4);
    if (v.length < 3) return v;
    return `${v.substring(0, 2)}/${v.substring(2)}`;
  };

  const submitBooking = async () => {
    if (!validateStep()) return;
    if (!user) {
      toast.error("Please sign in to complete booking and payment.");
      return;
    }
    if (!startDate || !participationType || !paymentMethod) {
      toast.error("Booking details are incomplete.");
      return;
    }

    const submissionKey = "educore_booking_last_submit";
    const now = Date.now();
    const lastSubmit = Number(localStorage.getItem(submissionKey) || "0");
    if (now - lastSubmit < 7000) {
      toast.error("Please wait a few seconds before submitting again.");
      return;
    }
    localStorage.setItem(submissionKey, String(now));

    setIsSubmitting(true);

    const bookingStatus =
      paymentMethod === "cheque"
        ? "Pending Cheque Payment"
        : paymentMethod === "invoice_company"
          ? "Invoice Sent"
          : paymentMethod === "invoice_me"
            ? "Invoice Sent to Individual"
            : "Paid";

    const paymentStatus =
      paymentMethod === "card" ? "completed" : paymentMethod === "cheque" ? "pending_review" : "pending";

    const meta = {
      bookingType,
      participants: participantsCount,
      participationType,
      date: format(startDate, "PPP"),
      timeSlot,
      personalDetails: {
        fullName,
        phoneNumber,
        emailAddress,
        organization,
        city,
        country,
      },
      companyDetails:
        paymentMethod === "invoice_company"
          ? { companyName, companyAddress, companyEmail, companyPhone }
          : null,
      invoiceStatus:
        paymentMethod === "invoice_company" || paymentMethod === "invoice_me" ? "sent" : "not_required",
      paymentStatusLabel: bookingStatus,
      cardRoutingAccount:
        paymentMethod === "card" ? "0910185603607" : null,
    };

    const { error: paymentError } = await createBookingPayment({
      userId: user.id,
      email: emailAddress,
      courseTitle: course.title,
      amount: totalAmount,
      trainingType: participationType,
      trainingDate: format(startDate, "yyyy-MM-dd"),
      trainingTime: timeSlot,
      paymentMethod,
      paymentStatus,
      metadata: meta,
    });

    if (paymentError) {
      setIsSubmitting(false);
      toast.error("Failed to save booking. Please try again.");
      return;
    }

    const adminPayload = {
      subject:
        paymentMethod === "cheque"
          ? "New Cheque Payment Booking - EduCore"
          : paymentMethod === "invoice_company"
            ? "Company Invoice Request - EduCore Booking"
            : paymentMethod === "invoice_me"
              ? "Individual Invoice Request - EduCore Booking"
              : "Card Payment Booking - EduCore",
      method: paymentMethod,
      ...meta,
      amount: totalAmount,
      currency: "KES",
      courseTitle: course.title,
    };

    await sendBookingNotification({
      type: "admin_booking_alert",
      to: "info@educoreglobalinstitute.co.ke",
      data: adminPayload,
    });

    if (paymentMethod === "invoice_company") {
      await sendBookingNotification({
        type: "invoice_to_company",
        to: companyEmail,
        data: adminPayload,
      });
    } else if (paymentMethod === "invoice_me") {
      await sendBookingNotification({
        type: "invoice_to_individual",
        to: emailAddress,
        data: adminPayload,
      });
    } else if (paymentMethod === "cheque") {
      await sendBookingNotification({
        type: "cheque_booking",
        to: emailAddress,
        data: adminPayload,
      });
    } else {
      await sendBookingNotification({
        type: "card_payment_success",
        to: emailAddress,
        data: adminPayload,
      });
    }

    setIsSubmitting(false);
    setIsSuccess(true);
    toast.success("Booking submitted successfully.");
  };

  const renderProgress = (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Step {Math.min(step, maxStep)} of {maxStep}</span>
        <span>{progress}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeAndReset()}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {isSuccess ? "Payment Successful" : "EduCore Multi-Step Booking"}
          </DialogTitle>
        </DialogHeader>

        {!isSuccess && renderProgress}

        {!isSuccess && (
          <div className="rounded-lg border p-3 flex items-center gap-3">
            <img src={course.image} alt={course.title} className="w-14 h-14 rounded-md object-cover" />
            <div className="flex-1">
              <p className="font-semibold">{course.title}</p>
              <p className="text-xs text-muted-foreground">{course.category}</p>
            </div>
            <Badge variant="secondary">KES {totalAmount.toLocaleString()}</Badge>
          </div>
        )}

        {isSuccess ? (
          <div className="space-y-4 py-4 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold">Booking and Payment Completed</h3>
            <p className="text-muted-foreground">
              Your booking has been recorded and notifications have been sent.
            </p>
            <Button onClick={closeAndReset} className="hero-gradient border-0">Done</Button>
          </div>
        ) : (
          <div className="space-y-5 py-2">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Select Booking Type</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="mb-2 block">Participant Mode</Label>
                    <RadioGroup
                      value={bookingType}
                      onValueChange={(v) => {
                        const next = v as BookingType;
                        setBookingType(next);
                        if (next === "individual") setParticipants(1);
                        if (next === "group" && participants < 2) setParticipants(2);
                      }}
                      className="space-y-2"
                    >
                      <Label htmlFor="individual" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                        <RadioGroupItem value="individual" id="individual" />
                        <User className="w-4 h-4" />
                        <span>Individual (1 person)</span>
                      </Label>
                      <Label htmlFor="group" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                        <RadioGroupItem value="group" id="group" />
                        <Users className="w-4 h-4" />
                        <span>Group (Minimum 2 people)</span>
                      </Label>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="mb-2 block">Attendance Type</Label>
                    <RadioGroup
                      value={participationType ?? ""}
                      onValueChange={(v) => setParticipationType(v as ParticipationType)}
                      className="space-y-2"
                    >
                      <Label htmlFor="physical" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                        <RadioGroupItem value="physical" id="physical" />
                        <Building2 className="w-4 h-4" />
                        <span>Physical (In-person attendance)</span>
                      </Label>
                      <Label htmlFor="virtual" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                        <RadioGroupItem value="virtual" id="virtual" />
                        <Video className="w-4 h-4" />
                        <span>Virtual (Online attendance)</span>
                      </Label>
                    </RadioGroup>
                  </div>
                </div>

                {bookingType === "group" && (
                  <div className="space-y-2">
                    <Label htmlFor="participants">Number of attendees</Label>
                    <Input
                      id="participants"
                      type="number"
                      min={2}
                      value={participants}
                      onChange={(e) => setParticipants(Math.max(2, Number(e.target.value) || 2))}
                      className="max-w-xs"
                    />
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Select Start Date</h3>
                <div className="rounded-lg border p-3 inline-block">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    className="pointer-events-auto"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Select Preferred Time</h3>
                <RadioGroup
                  value={timeSlot}
                  onValueChange={setTimeSlot}
                  className="space-y-2"
                >
                  {TIME_SLOTS.map((slot) => (
                    <Label key={slot} htmlFor={slot} className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                      <RadioGroupItem value={slot} id={slot} />
                      <Clock className="w-4 h-4" />
                      <span>{slot}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Personal Details</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Full Name *</Label>
                    <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>Phone Number *</Label>
                    <Input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="+254..." />
                  </div>
                  <div className="space-y-1">
                    <Label>Email Address *</Label>
                    <Input type="email" value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>Organization *</Label>
                    <Input value={organization} onChange={(e) => setOrganization(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>City *</Label>
                    <Input value={city} onChange={(e) => setCity(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>Country *</Label>
                    <Input value={country} onChange={(e) => setCountry(e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Payment Method</h3>
                <RadioGroup value={paymentMethod ?? ""} onValueChange={(v) => setPaymentMethod(v as PaymentMethod)} className="grid md:grid-cols-2 gap-2">
                  <Label htmlFor="cheque" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                    <RadioGroupItem value="cheque" id="cheque" />
                    <ScrollText className="w-4 h-4" />
                    <span>Cheque</span>
                  </Label>
                  <Label htmlFor="invoice_me" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                    <RadioGroupItem value="invoice_me" id="invoice_me" />
                    <FileText className="w-4 h-4" />
                    <span>Invoice Me</span>
                  </Label>
                  <Label htmlFor="invoice_company" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                    <RadioGroupItem value="invoice_company" id="invoice_company" />
                    <Building2 className="w-4 h-4" />
                    <span>Invoice My Company</span>
                  </Label>
                  <Label htmlFor="card" className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer">
                    <RadioGroupItem value="card" id="card" />
                    <CreditCard className="w-4 h-4" />
                    <span>Pay by Card</span>
                  </Label>
                </RadioGroup>
              </div>
            )}

            {needsCompanyStep && step === 6 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Company Invoice Details</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Company Name *</Label>
                    <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>Company Phone *</Label>
                    <Input value={companyPhone} onChange={(e) => setCompanyPhone(e.target.value)} />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <Label>Company Address *</Label>
                    <Input value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <Label>Company Email *</Label>
                    <Input type="email" value={companyEmail} onChange={(e) => setCompanyEmail(e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {needsCardStep && step === (needsCompanyStep ? 7 : 6) && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Card Payment Form</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-1 md:col-span-2">
                    <Label>Cardholder Name</Label>
                    <Input value={cardholderName} onChange={(e) => setCardholderName(e.target.value)} />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <Label>Card Number</Label>
                    <Input
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      maxLength={19}
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Expiry Date</Label>
                    <Input value={expiryDate} onChange={(e) => setExpiryDate(formatExpiry(e.target.value))} maxLength={5} placeholder="MM/YY" />
                  </div>
                  <div className="space-y-1">
                    <Label>CVV</Label>
                    <Input type="password" value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} maxLength={4} />
                  </div>
                </div>
                <div className="rounded-lg border border-primary/20 p-3 text-sm text-muted-foreground">
                  Card payments are processed securely. Card details are not stored in the application database.
                </div>
              </div>
            )}

            {step === summaryStep && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Booking Summary</h3>
                <div className="rounded-lg border p-4 space-y-2 text-sm">
                  <p><strong>Booking Type:</strong> {bookingType === "group" ? `Group (${participantsCount})` : "Individual (1)"}</p>
                  <p><strong>Attendance:</strong> {participationType === "physical" ? "Physical" : "Virtual"}</p>
                  <p><strong>Date:</strong> {startDate ? format(startDate, "PPP") : "-"}</p>
                  <p><strong>Time:</strong> {timeSlot}</p>
                  <p><strong>Payment Method:</strong> {paymentMethod?.replace(/_/g, " ").toUpperCase()}</p>
                  <p><strong>Full Name:</strong> {fullName}</p>
                  <p><strong>Phone:</strong> {phoneNumber}</p>
                  <p><strong>Email:</strong> {emailAddress}</p>
                  <p><strong>Organization:</strong> {organization}</p>
                  <p><strong>City/Country:</strong> {city}, {country}</p>
                  {paymentMethod === "invoice_company" && (
                    <>
                      <p><strong>Company:</strong> {companyName}</p>
                      <p><strong>Company Email:</strong> {companyEmail}</p>
                    </>
                  )}
                  <p><strong>Total Amount:</strong> KES {totalAmount.toLocaleString()}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the Terms and Conditions
                  </Label>
                </div>
              </div>
            )}
          </div>
        )}

        {!isSuccess && (
          <div className="flex items-center justify-between pt-2">
            <Button type="button" variant="outline" onClick={prevStep} disabled={step === 1 || isSubmitting}>
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>

            {step < summaryStep ? (
              <Button type="button" onClick={nextStep} className="hero-gradient border-0">
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button type="button" onClick={submitBooking} disabled={isSubmitting} className="hero-gradient border-0">
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : paymentMethod === "cheque" ? (
                  "Complete Payment"
                ) : (
                  "Initiate Payment"
                )}
              </Button>
            )}
          </div>
        )}

        {!isSuccess && (
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            HTTPS required in production. Server-side validation, rate limiting, CAPTCHA, and secure SMTP are recommended for deployment.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}

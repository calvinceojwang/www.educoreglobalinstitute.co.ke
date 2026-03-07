import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Building2, CreditCard, FileText, Lock, ScrollText } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { createPendingPaymentRequest } from "@/services/paymentsService";

type PaymentMethod = "invoice_company" | "invoice_me" | "cheque" | "pay_online";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle: string;
  amount: number;
  bookingDetails: {
    date: string;
    time: string;
    type: string;
    bookingType?: string;
  };
}

export function PaymentModal({ isOpen, onClose, courseTitle, amount, bookingDetails }: PaymentModalProps) {
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("pay_online");
  const [isProcessing, setIsProcessing] = useState(false);

  const [invoiceEmail, setInvoiceEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [chequeReference, setChequeReference] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  useEffect(() => {
    if (user?.email) {
      setInvoiceEmail(user.email);
    }
  }, [user?.email]);

  const trainingType = bookingDetails.type.includes("Physical") ? "physical" : "virtual";

  const createPendingRecord = async (
    method: PaymentMethod,
    transactionId?: string | null,
  ): Promise<boolean> => {
    const emailToUse = invoiceEmail || user?.email || "info@educoreglobalinstitute.co.ke";
    const { error } = await createPendingPaymentRequest({
      userId: user?.id || null,
      email: emailToUse,
      courseTitle,
      amount,
      trainingType,
      trainingDate: bookingDetails.date,
      trainingTime: bookingDetails.time,
      paymentMethod: method,
      transactionId: transactionId ?? null,
    });

    if (error) {
      if (import.meta.env.DEV) console.error("Failed to save payment request:", error);
      toast.error("Could not create payment request. Please try again.");
      return false;
    }
    return true;
  };

  const handleInvoiceCompany = async () => {
    if (!companyName.trim()) {
      toast.error("Enter company name for company invoicing.");
      return;
    }
    if (!invoiceEmail.trim()) {
      toast.error("Enter the invoice email address.");
      return;
    }

    setIsProcessing(true);
    const ok = await createPendingRecord("invoice_company", `INVOICE_COMPANY:${companyName.trim()}`);
    setIsProcessing(false);

    if (!ok) return;

    toast.success("Company invoice request submitted", {
      description: "An invoice will be generated and sent to your organization.",
    });
    onClose();
  };

  const handleInvoiceMe = async () => {
    if (!invoiceEmail.trim()) {
      toast.error("Enter your invoice email address.");
      return;
    }

    setIsProcessing(true);
    const ok = await createPendingRecord("invoice_me", "INVOICE_ME");
    setIsProcessing(false);

    if (!ok) return;

    toast.success("Personal invoice request submitted", {
      description: "Your invoice has been queued and will be sent to your email.",
    });
    onClose();
  };

  const handleCheque = async () => {
    if (!chequeReference.trim()) {
      toast.error("Enter cheque reference number.");
      return;
    }

    setIsProcessing(true);
    const ok = await createPendingRecord("cheque", `CHEQUE:${chequeReference.trim()}`);
    setIsProcessing(false);

    if (!ok) return;

    toast.success("Cheque payment request submitted", {
      description: "Our finance team will verify your cheque and update payment status.",
    });
    onClose();
  };

  const handlePayOnline = async () => {
    if (!cardName.trim() || !cardNumber.trim() || !expiryDate.trim() || !cvv.trim()) {
      toast.error("Enter complete card details to continue.");
      return;
    }

    // Only stores request as pending. Secure gateway processing can be connected later.
    const last4 = cardNumber.replace(/\s/g, "").slice(-4);
    setIsProcessing(true);
    const ok = await createPendingRecord("pay_online", `CARD_LAST4:${last4}`);
    setIsProcessing(false);

    if (!ok) return;

    toast.success("Online payment request submitted", {
      description: "Your secure card payment request has been recorded for processing.",
    });
    onClose();
  };

  const handlePayment = async () => {
    if (paymentMethod === "invoice_company") {
      await handleInvoiceCompany();
      return;
    }

    if (paymentMethod === "invoice_me") {
      await handleInvoiceMe();
      return;
    }

    if (paymentMethod === "cheque") {
      await handleCheque();
      return;
    }

    await handlePayOnline();
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const buttonLabel = (() => {
    if (paymentMethod === "invoice_company") return "Generate Company Invoice";
    if (paymentMethod === "invoice_me") return "Generate Personal Invoice";
    if (paymentMethod === "cheque") return "Submit Cheque Payment";
    return `Pay Online - KES ${amount.toLocaleString()}`;
  })();

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary" />
            Payment Method Selection
          </DialogTitle>
        </DialogHeader>

        <div className="p-4 bg-muted rounded-xl space-y-2">
          <h3 className="font-semibold">{courseTitle}</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Date: {bookingDetails.date}</p>
            <p>Time: {bookingDetails.time}</p>
            <p>Type: {bookingDetails.type}</p>
            {bookingDetails.bookingType && <p>Booking: {bookingDetails.bookingType}</p>}
          </div>
          <div className="pt-2 border-t border-border">
            <p className="text-lg font-bold text-primary">
              Total: KES {amount.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <Label className="text-sm font-medium">Select Payment Method</Label>
          <RadioGroup
            value={paymentMethod}
            onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <div>
              <RadioGroupItem value="invoice_company" id="invoice_company" className="peer sr-only" />
              <Label
                htmlFor="invoice_company"
                className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
              >
                <Building2 className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Invoice Company</p>
                  <p className="text-xs text-muted-foreground">Invoice your organization</p>
                </div>
              </Label>
            </div>

            <div>
              <RadioGroupItem value="invoice_me" id="invoice_me" className="peer sr-only" />
              <Label
                htmlFor="invoice_me"
                className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
              >
                <FileText className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Invoice Me</p>
                  <p className="text-xs text-muted-foreground">Personal invoice</p>
                </div>
              </Label>
            </div>

            <div>
              <RadioGroupItem value="cheque" id="cheque" className="peer sr-only" />
              <Label
                htmlFor="cheque"
                className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
              >
                <ScrollText className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Cheque</p>
                  <p className="text-xs text-muted-foreground">Pay with cheque</p>
                </div>
              </Label>
            </div>

            <div>
              <RadioGroupItem value="pay_online" id="pay_online" className="peer sr-only" />
              <Label
                htmlFor="pay_online"
                className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
              >
                <CreditCard className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Pay Online</p>
                  <p className="text-xs text-muted-foreground">Secure card payment</p>
                </div>
              </Label>
            </div>
          </RadioGroup>

          {(paymentMethod === "invoice_company" || paymentMethod === "invoice_me") && (
            <div className="space-y-3 animate-fade-up">
              {paymentMethod === "invoice_company" && (
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    placeholder="Your Organization Ltd"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="invoiceEmail">Invoice Email</Label>
                <Input
                  id="invoiceEmail"
                  type="email"
                  placeholder="info@educoreglobalinstitute.co.ke"
                  value={invoiceEmail}
                  onChange={(e) => setInvoiceEmail(e.target.value)}
                />
              </div>
            </div>
          )}

          {paymentMethod === "cheque" && (
            <div className="space-y-3 animate-fade-up">
              <div className="space-y-2">
                <Label htmlFor="chequeReference">Cheque Reference Number</Label>
                <Input
                  id="chequeReference"
                  placeholder="CHQ-001245"
                  value={chequeReference}
                  onChange={(e) => setChequeReference(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Submit your cheque details and our finance team will follow up with deposit instructions.
              </p>
            </div>
          )}

          {paymentMethod === "pay_online" && (
            <div className="space-y-4 animate-fade-up">
              <div className="space-y-2">
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input
                  id="cardName"
                  placeholder="John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  maxLength={19}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(formatExpiry(e.target.value))}
                    maxLength={5}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                    maxLength={3}
                    type="password"
                  />
                </div>
              </div>
            </div>
          )}

          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full hero-gradient border-0 hover:opacity-90"
            size="lg"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                Processing...
              </span>
            ) : (
              buttonLabel
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
            <Lock className="w-3 h-3" />
            Your payment information is handled securely
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

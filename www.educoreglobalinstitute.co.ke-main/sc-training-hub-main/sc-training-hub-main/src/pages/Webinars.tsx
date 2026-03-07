import { useState } from "react";
import { Layout } from "@/ui/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/primitives";
import { Search, Calendar, Users, Video, Clock, CheckCircle, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import {
  initiateMpesaStkPush,
  sendWebinarNotification,
} from "@/services/edgeFunctionsService";
import { createPendingMpesaPayment } from "@/services/paymentsService";
import {
  attachWebinarCheckoutRequest,
  createWebinarRegistration,
} from "@/services/webinarRegistrationService";
import type { Webinar } from "@/domain/webinar";
import { webinars } from "@/data/webinars";

const Webinars = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [formatFilter, setFormatFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);
  const [mpesaPhone, setMpesaPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const upcomingWebinars = webinars.filter(w => w.status === "scheduled" || w.status === "live");
  const completedWebinars = webinars.filter(w => w.status === "completed");
  const totalParticipants = webinars.reduce((acc, w) => acc + w.participants, 0);

  const filteredWebinars = webinars.filter(webinar => {
    const matchesSearch = webinar.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         webinar.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         webinar.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFormat = formatFilter === "all" || webinar.format === formatFilter;
    const matchesStatus = statusFilter === "all" || webinar.status === statusFilter;
    return matchesSearch && matchesFormat && matchesStatus;
  });

  const handleRegister = async (webinar: Webinar) => {
    if (!user) {
      toast.error("Please log in to register for webinars");
      return;
    }

    if (webinar.format === "paid") {
      setSelectedWebinar(webinar);
      setShowPaymentModal(true);
    } else {
      // Free webinar - save registration to database
      try {
        const { error } = await createWebinarRegistration({
          userId: user.id,
          webinarId: webinar.id,
          webinarTitle: webinar.title,
          webinarDate: webinar.date,
          webinarTime: webinar.time,
          format: webinar.format,
          amount: 0,
          paymentStatus: "completed",
        });

        if (error) {
          if (import.meta.env.DEV) console.error("Registration error:", error);
          toast.error("Failed to register. Please try again.");
          return;
        }

        // Send email notification
        try {
          await sendWebinarNotification({
            to: user.email,
            webinarName: webinar.title,
            date: webinar.date,
            time: webinar.time,
            amount: 0,
          });
        } catch (emailError) {
          if (import.meta.env.DEV) console.error("Failed to send email:", emailError);
        }

        toast.success("Successfully registered!", {
          description: `You've been registered for "${webinar.title}". Check your email for details.`,
        });
      } catch (error) {
        toast.error("An error occurred. Please try again.");
      }
    }
  };

  const handleMpesaPayment = async () => {
    if (!selectedWebinar || !user) return;

    if (!mpesaPhone || mpesaPhone.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }

    setIsProcessing(true);

    try {
      // First save registration as pending
      const { data: registrationData, error: regError } = await createWebinarRegistration({
        userId: user.id,
        webinarId: selectedWebinar.id,
        webinarTitle: selectedWebinar.title,
        webinarDate: selectedWebinar.date,
        webinarTime: selectedWebinar.time,
        format: selectedWebinar.format,
        amount: selectedWebinar.price || 0,
        paymentStatus: "pending",
      });

      if (regError) {
        if (import.meta.env.DEV) console.error("Registration error:", regError);
        toast.error("Failed to start registration. Please try again.");
        setIsProcessing(false);
        return;
      }

      if (!registrationData?.id) {
        toast.error("Registration setup failed. Please try again.");
        setIsProcessing(false);
        return;
      }

      const { data, error } = await initiateMpesaStkPush({
        phone: mpesaPhone,
        amount: selectedWebinar.price || 0,
        transactionDesc: "Webinar",
      });

      if (error) {
        toast.error("Failed to initiate payment. Please try again.");
        setIsProcessing(false);
        return;
      }

      if (data?.success) {
        // Persist checkout request ID for callback reconciliation
        const checkoutRequestId = data.checkoutRequestId as string | undefined;
        if (checkoutRequestId) {
          await attachWebinarCheckoutRequest(registrationData.id, checkoutRequestId);

          await createPendingMpesaPayment({
            userId: user.id,
            email: user.email || "info@educoreglobalinstitute.co.ke",
            courseTitle: `Webinar: ${selectedWebinar.title}`,
            amount: selectedWebinar.price || 0,
            trainingType: "virtual",
            trainingDate: selectedWebinar.date,
            trainingTime: selectedWebinar.time,
            transactionId: checkoutRequestId,
          });
        }

        toast.success("STK Push sent to your phone!", {
          description: "Please enter your M-Pesa PIN to complete payment.",
        });

        // Send email notification
        try {
          await sendWebinarNotification({
            to: user.email,
            webinarName: selectedWebinar.title,
            date: selectedWebinar.date,
            time: selectedWebinar.time,
            amount: selectedWebinar.price || 0,
          });
        } catch (emailError) {
          if (import.meta.env.DEV) console.error("Failed to send email:", emailError);
        }

        setTimeout(() => {
          setIsProcessing(false);
          setShowPaymentModal(false);
          setMpesaPhone("");
          setSelectedWebinar(null);
        }, 3000);
      } else {
        toast.error(data?.message || "Payment failed. Please try again.");
        setIsProcessing(false);
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      setIsProcessing(false);
    }
  };

  const getStatusBadge = (status: Webinar["status"]) => {
    const styles = {
      draft: "bg-gray-100 text-gray-700",
      scheduled: "bg-blue-100 text-blue-700",
      live: "bg-red-100 text-red-700 animate-pulse",
      completed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    return <Badge className={styles[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
  };

  return (
    <Layout>
      {/* Header */}
      <section className="hero-gradient py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Welcome to Our Webinars
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Join our expert-led sessions and enhance your skills from anywhere in the world
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">{upcomingWebinars.length}</CardTitle>
                <CardDescription className="text-lg">Upcoming Events</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">{completedWebinars.length}</CardTitle>
                <CardDescription className="text-lg">Completed Events</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">{totalParticipants.toLocaleString()}</CardTitle>
                <CardDescription className="text-lg">Participants Attended</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <Label className="text-sm font-medium mb-2 block">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search topics, subjects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Label className="text-sm font-medium mb-2 block">Format</Label>
              <Select value={formatFilter} onValueChange={setFormatFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Formats" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Formats</SelectItem>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Label className="text-sm font-medium mb-2 block">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button 
              onClick={() => {
                setSearchQuery("");
                setFormatFilter("all");
                setStatusFilter("all");
              }}
              variant="outline"
            >
              Reset
            </Button>
          </div>
        </div>
      </section>

      {/* Webinars Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <p className="text-muted-foreground mb-6">
            Showing {filteredWebinars.length} webinars
          </p>
          
          {filteredWebinars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWebinars.map((webinar) => (
                <Card key={webinar.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={webinar.image}
                      alt={webinar.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      {getStatusBadge(webinar.status)}
                      <Badge variant={webinar.format === "free" ? "secondary" : "default"}>
                        {webinar.format === "free" ? "Free" : `KES ${webinar.price?.toLocaleString()}`}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-lg mb-2">{webinar.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{webinar.description}</p>
                    
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(webinar.date).toLocaleDateString('en-US', { dateStyle: 'medium' })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{webinar.time} - {webinar.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{webinar.participants} registered</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        <span>{webinar.instructor}</span>
                      </div>
                    </div>
                    
                    <Badge variant="outline" className="mb-4">{webinar.category}</Badge>
                    
                    <Button 
                      onClick={() => handleRegister(webinar)}
                      disabled={webinar.status === "completed" || webinar.status === "cancelled"}
                      className="w-full hero-gradient border-0 hover:opacity-90"
                    >
                      {webinar.status === "completed" ? "View Recording" : 
                       webinar.status === "live" ? "Join Now" : "Register"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">No webinars found</p>
              <p className="text-sm text-muted-foreground mt-2">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Payment Modal for Paid Webinars */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-green-600" />
              Pay with M-Pesa
            </DialogTitle>
          </DialogHeader>
          
          {selectedWebinar && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold">{selectedWebinar.title}</h4>
                <p className="text-sm text-muted-foreground">{selectedWebinar.date} at {selectedWebinar.time}</p>
                <p className="text-lg font-bold text-primary mt-2">
                  KES {selectedWebinar.price?.toLocaleString()}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">M-Pesa Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="0712345678"
                  value={mpesaPhone}
                  onChange={(e) => setMpesaPhone(e.target.value.replace(/\D/g, "").slice(0, 12))}
                />
              </div>

              <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <p className="text-sm text-green-700 dark:text-green-300">
                    You will receive an STK Push notification. Enter your M-Pesa PIN to complete payment.
                  </p>
                </div>
              </div>

              <Button
                onClick={handleMpesaPayment}
                disabled={isProcessing}
                className="w-full hero-gradient border-0"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    Processing...
                  </span>
                ) : (
                  `Pay KES ${selectedWebinar.price?.toLocaleString()}`
                )}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Webinars;

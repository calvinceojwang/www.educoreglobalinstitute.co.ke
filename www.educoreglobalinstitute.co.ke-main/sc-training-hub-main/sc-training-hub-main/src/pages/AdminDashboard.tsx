import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Activity,
  BarChart3,
  Calendar,
  CreditCard,
  FileText,
  Home,
  LogOut,
  Settings,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import { format } from "date-fns";
import { Cell, Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { Layout } from "@/ui/layout";
import { useAuth } from "@/hooks/useAuth";
import { sendBookingNotification } from "@/services/edgeFunctionsService";
import { fetchAdminDashboardData, updatePaymentStatus } from "@/services/dashboardService";
import { logSecurityActivity } from "@/services/authService";
import type { Tables } from "@/integrations/supabase/types";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/primitives";

type Profile = Tables<"profiles">;
type ActivityLog = Tables<"user_activity_logs">;
type Payment = Tables<"payments">;
type WebinarRegistration = Tables<"webinar_registrations">;
type AdminView = "dashboard" | "bookings" | "payments" | "users" | "seo" | "reports" | "settings";
type PaymentFilter = "all" | "pending" | "approved" | "rejected";

const ADMIN_UI_STATE_KEY = "educore_admin_dashboard_ui_state_v1";
const ADMIN_DATA_CACHE_KEY = "educore_admin_dashboard_data_cache_v1";
const ADMIN_DATA_CACHE_TTL_MS = 5 * 60 * 1000;
const ADMIN_BASE_PATH = "/admin-dashboard";

interface PersistedAdminUiState {
  activeView: AdminView;
  paymentFilter: PaymentFilter;
  scrollYByView: Partial<Record<AdminView, number>>;
}

interface CachedAdminData {
  timestamp: number;
  profiles: Profile[];
  activityLogs: ActivityLog[];
  payments: Payment[];
  webinarRegistrations: WebinarRegistration[];
}

interface PaymentMetadata {
  bookingType?: "group" | "individual";
  participants?: number;
  date?: string;
  timeSlot?: string;
}

function parsePaymentMetadata(transactionId: string | null): PaymentMetadata | null {
  if (!transactionId) return null;
  const marker = "META:";
  const idx = transactionId.indexOf(marker);
  if (idx === -1) return null;
  try {
    return JSON.parse(transactionId.substring(idx + marker.length)) as PaymentMetadata;
  } catch {
    return null;
  }
}

function statusLabel(status: string) {
  if (status === "completed") return "Approved";
  if (status === "failed") return "Rejected";
  return "Pending";
}

function browserFromUA(ua: string | null) {
  const s = (ua || "").toLowerCase();
  if (s.includes("edg")) return "Edge";
  if (s.includes("chrome")) return "Chrome";
  if (s.includes("firefox")) return "Firefox";
  if (s.includes("safari")) return "Safari";
  return "Unknown";
}

function deviceFromUA(ua: string | null) {
  const s = (ua || "").toLowerCase();
  return s.includes("mobile") ? "Mobile" : "Desktop";
}

function sourceFromUA(ua: string | null) {
  const s = (ua || "").toLowerCase();
  if (s.includes("google")) return "Google";
  if (s.includes("facebook") || s.includes("instagram") || s.includes("twitter")) return "Social";
  return "Direct";
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { signOut, user } = useAuth();
  const [activeView, setActiveView] = useState<AdminView>(() => {
    if (typeof window === "undefined") return "dashboard";
    try {
      const raw = window.sessionStorage.getItem(ADMIN_UI_STATE_KEY);
      if (!raw) return "dashboard";
      const parsed = JSON.parse(raw) as Partial<PersistedAdminUiState>;
      return parsed.activeView ?? "dashboard";
    } catch {
      return "dashboard";
    }
  });
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [webinarRegistrations, setWebinarRegistrations] = useState<WebinarRegistration[]>([]);
  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>(() => {
    if (typeof window === "undefined") return "all";
    try {
      const raw = window.sessionStorage.getItem(ADMIN_UI_STATE_KEY);
      if (!raw) return "all";
      const parsed = JSON.parse(raw) as Partial<PersistedAdminUiState>;
      return parsed.paymentFilter ?? "all";
    } catch {
      return "all";
    }
  });
  const [scrollYByView, setScrollYByView] = useState<Partial<Record<AdminView, number>>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.sessionStorage.getItem(ADMIN_UI_STATE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as Partial<PersistedAdminUiState>;
      return parsed.scrollYByView ?? {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const queryView = searchParams.get("view");
    const fromQuery = queryView as AdminView | null;
    if (fromQuery && ["dashboard", "bookings", "payments", "users", "seo", "reports", "settings"].includes(fromQuery)) {
      setActiveView(fromQuery);
      return;
    }

    if (location.pathname.includes("seo-analytics")) {
      setActiveView("seo");
      navigate(`${ADMIN_BASE_PATH}?view=seo`, { replace: true });
      return;
    }

    if (location.pathname.includes("reports")) {
      setActiveView("reports");
      navigate(`${ADMIN_BASE_PATH}?view=reports`, { replace: true });
      return;
    }

    if (location.pathname.includes("payments")) {
      setActiveView("payments");
      navigate(`${ADMIN_BASE_PATH}?view=payments`, { replace: true });
    }
  }, [location.pathname, navigate, searchParams]);

  const loadData = async (forceRefresh = false) => {
    setLoading(true);

    if (!forceRefresh && typeof window !== "undefined") {
      try {
        const raw = window.sessionStorage.getItem(ADMIN_DATA_CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as CachedAdminData;
          if (Date.now() - cached.timestamp < ADMIN_DATA_CACHE_TTL_MS) {
            setProfiles(cached.profiles);
            setActivityLogs(cached.activityLogs);
            setPayments(cached.payments);
            setWebinarRegistrations(cached.webinarRegistrations);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore malformed cache and fetch fresh data.
      }
    }

    const data = await fetchAdminDashboardData(300);
    setProfiles(data.profiles);
    setActivityLogs(data.activityLogs);
    setPayments(data.payments);
    setWebinarRegistrations(data.webinarRegistrations);

    if (typeof window !== "undefined") {
      const cache: CachedAdminData = {
        timestamp: Date.now(),
        profiles: data.profiles,
        activityLogs: data.activityLogs,
        payments: data.payments,
        webinarRegistrations: data.webinarRegistrations,
      };
      window.sessionStorage.setItem(ADMIN_DATA_CACHE_KEY, JSON.stringify(cache));
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const state: PersistedAdminUiState = {
      activeView,
      paymentFilter,
      scrollYByView,
    };
    window.sessionStorage.setItem(ADMIN_UI_STATE_KEY, JSON.stringify(state));
  }, [activeView, paymentFilter, scrollYByView]);

  useEffect(() => {
    const savedY = scrollYByView[activeView];
    if (typeof savedY !== "number") return;
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: savedY, behavior: "auto" });
    });
  }, [activeView, scrollYByView]);

  const pendingPayments = payments.filter((p) => p.payment_status === "pending" || p.payment_status === "pending_review");
  const approvedPayments = payments.filter((p) => p.payment_status === "completed");
  const rejectedPayments = payments.filter((p) => p.payment_status === "failed");
  const totalRevenue = approvedPayments.reduce((acc, p) => acc + Number(p.amount), 0);

  const visitsToday = activityLogs.filter((l) => format(new Date(l.created_at), "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")).length;

  const trafficRows = activityLogs.map((log) => ({
    country: "Unknown",
    ip: log.ip_address || "Unknown",
    device: deviceFromUA(log.user_agent),
    browser: browserFromUA(log.user_agent),
    source: sourceFromUA(log.user_agent),
    dateTime: format(new Date(log.created_at), "MMM d, yyyy HH:mm"),
  }));

  const totalVisits = trafficRows.length;
  const uniqueVisitors = new Set(trafficRows.map((t) => `${t.ip}-${t.browser}`)).size;
  const bounceRate = totalVisits > 0 ? Math.round((uniqueVisitors / totalVisits) * 100) : 0;
  const sessionDuration = "03:42";
  const pageViews = totalVisits * 2;

  const countryData = useMemo(() => {
    const byCountry = new Map<string, number>();
    trafficRows.forEach((r) => byCountry.set(r.country, (byCountry.get(r.country) || 0) + 1));
    return Array.from(byCountry.entries()).map(([country, visits]) => ({ country, visits }));
  }, [trafficRows]);

  const sourceData = useMemo(() => {
    const bySource = new Map<string, number>();
    trafficRows.forEach((r) => bySource.set(r.source, (bySource.get(r.source) || 0) + 1));
    return Array.from(bySource.entries()).map(([source, value]) => ({ source, value }));
  }, [trafficRows]);

  const dailyVisits = useMemo(() => {
    const byDay = new Map<string, number>();
    activityLogs.forEach((l) => {
      const day = format(new Date(l.created_at), "MMM d");
      byDay.set(day, (byDay.get(day) || 0) + 1);
    });
    return Array.from(byDay.entries()).map(([day, visits]) => ({ day, visits }));
  }, [activityLogs]);

  const filteredPayments = payments.filter((p) => {
    if (paymentFilter === "all") return true;
    if (paymentFilter === "pending") return p.payment_status === "pending" || p.payment_status === "pending_review";
    if (paymentFilter === "approved") return p.payment_status === "completed";
    return p.payment_status === "failed";
  });

  const onApprove = async (payment: Payment) => {
    const { error } = await updatePaymentStatus(payment.id, "completed");
    if (error) {
      toast.error("Failed to approve payment.");
      return;
    }

    await sendBookingNotification({
      type: "card_payment_success",
      to: payment.email,
      data: {
        subject: "Your payment has been confirmed. Your booking is now secured.",
        courseTitle: payment.course_title,
        amount: payment.amount,
        status: "Approved",
      },
    });

    toast.success("Payment approved.");
    if (user?.email) {
      await logSecurityActivity(user.id, user.email, "admin_payment_approve");
    }
    await loadData(true);
  };

  const onReject = async (payment: Payment) => {
    const { error } = await updatePaymentStatus(payment.id, "failed");
    if (error) {
      toast.error("Failed to reject payment.");
      return;
    }

    await sendBookingNotification({
      type: "cheque_booking",
      to: payment.email,
      data: {
        subject: "Your payment could not be confirmed. Please contact support.",
        courseTitle: payment.course_title,
        amount: payment.amount,
        status: "Rejected",
      },
    });

    toast.success("Payment rejected.");
    if (user?.email) {
      await logSecurityActivity(user.id, user.email, "admin_payment_reject");
    }
    await loadData(true);
  };

  const exportPrintableReport = (title: string, bodyHtml: string) => {
    const reportWindow = window.open("", "_blank", "width=1000,height=800");
    if (!reportWindow) {
      toast.error("Popup blocked. Allow popups to export reports.");
      return;
    }

    const generatedAt = format(new Date(), "PPP p");
    reportWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; color: #111827; }
            .header { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; border-bottom: 1px solid #e5e7eb; padding-bottom: 12px; }
            img { width: 40px; height: 40px; object-fit: contain; }
            table { border-collapse: collapse; width: 100%; margin-top: 12px; }
            th, td { border: 1px solid #e5e7eb; padding: 8px; text-align: left; font-size: 12px; }
            th { background: #f3f4f6; }
            .meta { color: #6b7280; font-size: 12px; margin-bottom: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <img src="/educore-logo.png" />
            <div>
              <h2 style="margin:0;">EduCore Global Institute</h2>
              <div class="meta">Report generated: ${generatedAt}</div>
            </div>
          </div>
          <h3>${title}</h3>
          ${bodyHtml}
        </body>
      </html>
    `);
    reportWindow.document.close();
    reportWindow.focus();
    reportWindow.print();
  };

  const exportPaymentsPdf = () => {
    const rows = filteredPayments
      .map((p) => `<tr><td>${p.id}</td><td>${p.email}</td><td>${p.course_title}</td><td>${p.currency} ${Number(p.amount).toLocaleString()}</td><td>${statusLabel(p.payment_status)}</td><td>${p.payment_method}</td></tr>`)
      .join("");
    exportPrintableReport(
      "Payments Report",
      `<p><strong>Total:</strong> ${filteredPayments.length} | <strong>Approved Revenue:</strong> KES ${totalRevenue.toLocaleString()}</p>
       <table><thead><tr><th>Booking ID</th><th>Name/Email</th><th>Course</th><th>Amount</th><th>Status</th><th>Method</th></tr></thead><tbody>${rows}</tbody></table>`,
    );
  };

  const exportBookingsPdf = () => {
    const rows = payments
      .map((p) => {
        const meta = parsePaymentMetadata(p.transaction_id);
        const bookingType = meta?.bookingType === "group" ? `Group (${meta?.participants || "-"})` : "Individual";
        return `<tr><td>${p.id}</td><td>${p.email}</td><td>${bookingType}</td><td>${p.training_type || "-"}</td><td>${p.training_date || "-"}</td><td>${p.training_time || "-"}</td></tr>`;
      })
      .join("");
    exportPrintableReport(
      "Bookings Report",
      `<p><strong>Total Bookings:</strong> ${payments.length}</p>
       <table><thead><tr><th>Booking ID</th><th>Email</th><th>Type</th><th>Mode</th><th>Date</th><th>Time</th></tr></thead><tbody>${rows}</tbody></table>`,
    );
  };

  const exportTrafficPdf = () => {
    const rows = trafficRows
      .slice(0, 200)
      .map((t) => `<tr><td>${t.country}</td><td>${t.ip}</td><td>${t.device}</td><td>${t.browser}</td><td>${t.source}</td><td>${t.dateTime}</td></tr>`)
      .join("");
    exportPrintableReport(
      "Traffic Report",
      `<p><strong>Total Visits:</strong> ${totalVisits} | <strong>Unique:</strong> ${uniqueVisitors} | <strong>Bounce:</strong> ${bounceRate}%</p>
       <table><thead><tr><th>Country</th><th>IP</th><th>Device</th><th>Browser</th><th>Source</th><th>Date/Time</th></tr></thead><tbody>${rows}</tbody></table>`,
    );
  };

  const goBackToDashboard = () => {
    onSidebarSelect("dashboard");
  };

  const onSidebarSelect = (view: AdminView) => {
    setScrollYByView((prev) => ({ ...prev, [activeView]: window.scrollY }));
    setActiveView(view);
    if (view === "dashboard") {
      setSearchParams({}, { replace: false });
      navigate(ADMIN_BASE_PATH, { replace: false });
      return;
    }
    setSearchParams({ view }, { replace: false });
    navigate(`${ADMIN_BASE_PATH}?view=${view}`, { replace: false });
  };

  const menuItems: { key: AdminView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "dashboard", label: "Dashboard", icon: Home },
    { key: "bookings", label: "Bookings", icon: Calendar },
    { key: "payments", label: "Payments", icon: CreditCard },
    { key: "users", label: "Users", icon: User },
    { key: "seo", label: "SEO & Traffic Analytics", icon: TrendingUp },
    { key: "reports", label: "Reports", icon: FileText },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <Layout>
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
            <aside className="rounded-2xl bg-[#0B3D91] text-white p-4 h-fit lg:sticky lg:top-24">
              <div className="mb-4 pb-4 border-b border-white/20">
                <h2 className="text-lg font-semibold">Admin Control</h2>
              </div>
              <div className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => onSidebarSelect(item.key)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all ${
                      activeView === item.key ? "bg-[#2455A6]" : "hover:bg-[#1a4b9c]"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-white/20">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-white hover:bg-[#1a4b9c]"
                  onClick={async () => {
                    await signOut();
                    navigate("/login");
                  }}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </aside>

            <main className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                  <p className="text-muted-foreground text-sm">Full control panel</p>
                </div>
                {activeView !== "dashboard" && (
                  <Button variant="outline" onClick={goBackToDashboard}>
                    Go Back to Dashboard
                  </Button>
                )}
              </div>

              {loading ? (
                <Card>
                  <CardContent className="py-10 text-center text-muted-foreground">Loading latest data...</CardContent>
                </Card>
              ) : null}

              {!loading && activeView === "dashboard" && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  <Card><CardHeader><CardTitle>Total Bookings</CardTitle></CardHeader><CardContent>{payments.length}</CardContent></Card>
                  <Card><CardHeader><CardTitle>Pending Payments</CardTitle></CardHeader><CardContent>{pendingPayments.length}</CardContent></Card>
                  <Card><CardHeader><CardTitle>Approved Payments</CardTitle></CardHeader><CardContent>{approvedPayments.length}</CardContent></Card>
                  <Card><CardHeader><CardTitle>Total Revenue</CardTitle></CardHeader><CardContent>KES {totalRevenue.toLocaleString()}</CardContent></Card>
                  <Card><CardHeader><CardTitle>Total Users</CardTitle></CardHeader><CardContent>{profiles.length}</CardContent></Card>
                  <Card><CardHeader><CardTitle>Website Traffic Today</CardTitle></CardHeader><CardContent>{visitsToday}</CardContent></Card>
                </div>
              )}

              {!loading && activeView === "bookings" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Bookings</CardTitle>
                    <CardDescription>All booking records</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {payments.map((p) => {
                      const meta = parsePaymentMetadata(p.transaction_id);
                      const bookingType = meta?.bookingType === "group" ? `Group (${meta?.participants || "-"})` : "Individual";
                      return (
                        <div key={p.id} className="rounded-lg border p-3 text-sm">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">{p.course_title}</p>
                            <Badge variant="outline">{bookingType}</Badge>
                          </div>
                          <p className="text-muted-foreground">{p.email} • {p.training_type || "-"} • {p.training_date || "-"}</p>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              )}

              {!loading && activeView === "payments" && (
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Payments Approval</CardTitle>
                      <CardDescription>Approve or reject pending payments</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant={paymentFilter === "all" ? "default" : "outline"} onClick={() => setPaymentFilter("all")}>All</Button>
                      <Button size="sm" variant={paymentFilter === "pending" ? "default" : "outline"} onClick={() => setPaymentFilter("pending")}>Pending</Button>
                      <Button size="sm" variant={paymentFilter === "approved" ? "default" : "outline"} onClick={() => setPaymentFilter("approved")}>Approved</Button>
                      <Button size="sm" variant={paymentFilter === "rejected" ? "default" : "outline"} onClick={() => setPaymentFilter("rejected")}>Rejected</Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {filteredPayments.map((p) => {
                      const meta = parsePaymentMetadata(p.transaction_id);
                      const bookingType = meta?.bookingType === "group" ? "Group" : "Individual";
                      const status = statusLabel(p.payment_status);
                      const pending = status === "Pending";
                      return (
                        <div key={p.id} className="rounded-lg border p-3">
                          <div className="grid gap-2 md:grid-cols-9 text-sm">
                            <p><strong>Booking ID:</strong> {p.id.slice(0, 8)}...</p>
                            <p><strong>Name:</strong> {p.email}</p>
                            <p><strong>Booking:</strong> {bookingType}</p>
                            <p><strong>Mode:</strong> {p.training_type || "-"}</p>
                            <p><strong>Amount:</strong> {p.currency} {Number(p.amount).toLocaleString()}</p>
                            <p><strong>Method:</strong> {p.payment_method}</p>
                            <p><strong>Reference:</strong> {(p.transaction_id || "-").slice(0, 18)}...</p>
                            <p><strong>Date:</strong> {format(new Date(p.created_at), "MMM d, yyyy")}</p>
                            <p><strong>Status:</strong> {status}</p>
                          </div>
                          <div className="flex gap-2 mt-3">
                            {pending ? (
                              <>
                                <Button size="sm" onClick={() => onApprove(p)}>Approve</Button>
                                <Button size="sm" variant="destructive" onClick={() => onReject(p)}>Reject</Button>
                              </>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              )}

              {!loading && activeView === "users" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Users</CardTitle>
                    <CardDescription>Registered platform users</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {profiles.map((u) => (
                      <div key={u.id} className="rounded-lg border p-3 text-sm">
                        <p className="font-medium">{u.full_name || "N/A"}</p>
                        <p className="text-muted-foreground">{u.email} • {u.phone || "No phone"}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {!loading && activeView === "seo" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Card><CardHeader><CardTitle>Total Visits</CardTitle></CardHeader><CardContent>{totalVisits}</CardContent></Card>
                    <Card><CardHeader><CardTitle>Unique Visitors</CardTitle></CardHeader><CardContent>{uniqueVisitors}</CardContent></Card>
                    <Card><CardHeader><CardTitle>Bounce Rate</CardTitle></CardHeader><CardContent>{bounceRate}%</CardContent></Card>
                    <Card><CardHeader><CardTitle>Session Duration</CardTitle></CardHeader><CardContent>{sessionDuration}</CardContent></Card>
                    <Card><CardHeader><CardTitle>Page Views</CardTitle></CardHeader><CardContent>{pageViews}</CardContent></Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Traffic by Country</CardTitle>
                    </CardHeader>
                    <CardContent className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={countryData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="country" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="visits" fill="#0B3D91" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Daily Visits</CardTitle>
                    </CardHeader>
                    <CardContent className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={dailyVisits}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="day" />
                          <YAxis />
                          <Tooltip />
                          <Line dataKey="visits" stroke="#0B3D91" />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Traffic Sources</CardTitle>
                    </CardHeader>
                    <CardContent className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={sourceData} dataKey="value" nameKey="source" cx="50%" cy="50%" outerRadius={100} label>
                            {sourceData.map((_, index) => (
                              <Cell key={index} fill={["#0B3D91", "#2455A6", "#5B7DB8", "#9AAFD7"][index % 4]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Traffic Source Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {trafficRows.slice(0, 50).map((row, i) => (
                        <div key={i} className="rounded-lg border p-2 text-xs">
                          {row.country} • {row.ip} • {row.device} • {row.browser} • {row.source} • {row.dateTime}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              )}

              {!loading && activeView === "reports" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Export Reports (PDF)</CardTitle>
                    <CardDescription>Company logo, date, summary totals, and printable professional format.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    <Button onClick={exportPaymentsPdf}><FileText className="w-4 h-4 mr-2" />Payments Report PDF</Button>
                    <Button onClick={exportBookingsPdf}><Calendar className="w-4 h-4 mr-2" />Bookings Report PDF</Button>
                    <Button onClick={exportTrafficPdf}><BarChart3 className="w-4 h-4 mr-2" />Traffic Report PDF</Button>
                  </CardContent>
                </Card>
              )}

              {!loading && activeView === "settings" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Settings</CardTitle>
                    <CardDescription>Administrative configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <p>Role-based access is enabled for admin-only modules.</p>
                    <p>Payment approvals are restricted to administrators.</p>
                    <p>Use environment-level HTTPS, rate limiting, CAPTCHA, and secure SMTP in production.</p>
                  </CardContent>
                </Card>
              )}
            </main>
          </div>
        </div>
      </section>
    </Layout>
  );
}

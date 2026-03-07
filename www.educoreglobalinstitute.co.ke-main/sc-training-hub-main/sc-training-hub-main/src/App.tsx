import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { CookieConsent } from "@/components/cookie/CookieConsent";
import { SeoRouteManager } from "@/components/seo/SeoRouteManager";
import { AdminRoute } from "@/components/auth/AdminRoute";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const Index = lazy(() => import("./pages/Index"));
const Training = lazy(() => import("./pages/Training"));
const CourseCategories = lazy(() => import("./pages/CourseCategories"));
const Webinars = lazy(() => import("./pages/Webinars"));
const Destinations = lazy(() => import("./pages/Destinations"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Careers = lazy(() => import("./pages/Careers"));
const Blog = lazy(() => import("./pages/Blog"));
const Support = lazy(() => import("./pages/Support"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CookiesPolicy = lazy(() => import("./pages/CookiesPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();
const ADMIN_BASE_PATH = "/admin-dashboard";

const RouteFallback = () => <div className="min-h-[40vh]" aria-hidden="true" />;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthProvider>
        <TooltipProvider>
          <SeoRouteManager />
          <Toaster />
          <Sonner />
          <CookieConsent />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/training" element={<Training />} />
              <Route path="/categories" element={<CourseCategories />} />
              <Route path="/webinars" element={<Webinars />} />
              <Route path="/destinations/:code" element={<Destinations />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/support" element={<Support />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path={ADMIN_BASE_PATH} element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path={`${ADMIN_BASE_PATH}/*`} element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/secure-admin-portal" element={<Navigate to={ADMIN_BASE_PATH} replace />} />
              <Route path="/secure-admin-portal/*" element={<Navigate to={ADMIN_BASE_PATH} replace />} />
              <Route path="/admin" element={<Navigate to={ADMIN_BASE_PATH} replace />} />
              <Route path="/admin/*" element={<Navigate to={ADMIN_BASE_PATH} replace />} />
              <Route path="/payments/approve" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/seo-analytics" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/reports/export" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/cookies-policy" element={<CookiesPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </TooltipProvider>
      </AuthProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;

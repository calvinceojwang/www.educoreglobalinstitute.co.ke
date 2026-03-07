import { ReactNode, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { useAuth } from "@/hooks/useAuth";
import { logSecurityActivity } from "@/services/authService";

interface AdminRouteProps {
  children: ReactNode;
}

const ADMIN_INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000;

export function AdminRoute({ children }: AdminRouteProps) {
  const navigate = useNavigate();
  const { user, loading, isAdmin, signOut } = useAuth();
  const [roleCheckDone, setRoleCheckDone] = useState(false);

  useEffect(() => {
    if (!loading) {
      setRoleCheckDone(true);
    }
  }, [loading]);

  useEffect(() => {
    if (!user || !isAdmin) return;

    let timeoutId: number | null = null;
    const resetTimer = () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
      timeoutId = window.setTimeout(async () => {
        if (user.email) {
          await logSecurityActivity(user.id, user.email, "admin_logout");
        }
        await signOut();
        navigate("/login", { replace: true });
      }, ADMIN_INACTIVITY_TIMEOUT_MS);
    };

    const events: Array<keyof WindowEventMap> = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    events.forEach((eventName) => window.addEventListener(eventName, resetTimer));
    resetTimer();

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
      events.forEach((eventName) => window.removeEventListener(eventName, resetTimer));
    };
  }, [isAdmin, navigate, signOut, user]);

  if (loading || !roleCheckDone) {
    return null;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <Layout>
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-lg mx-auto rounded-xl border p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                <ShieldAlert className="h-7 w-7 text-red-700" />
              </div>
              <h1 className="text-2xl font-semibold">403 Unauthorized</h1>
              <p className="mt-2 text-muted-foreground">
                You do not have permission to access administrative modules.
              </p>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return <>{children}</>;
}

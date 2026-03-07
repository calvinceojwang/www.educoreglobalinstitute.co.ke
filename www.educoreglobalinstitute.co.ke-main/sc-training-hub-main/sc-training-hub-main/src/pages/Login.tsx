import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { GraduationCap, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { logLoginActivity, signInWithPassword } from "@/services/authService";
import { sanitizeEmail } from "@/lib/security";

const LOGIN_SECURITY_STORAGE_KEY = "educore_login_security_v1";
const MAX_FAILED_ATTEMPTS = 5;
const CAPTCHA_THRESHOLD = 3;
const LOCKOUT_MINUTES = 15;

interface LoginSecurityState {
  failedAttempts: number;
  lockUntil: number;
}

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaChallenge, setCaptchaChallenge] = useState<{ a: number; b: number } | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const getSecurityState = (): LoginSecurityState => {
    const emptyState: LoginSecurityState = { failedAttempts: 0, lockUntil: 0 };
    try {
      const email = sanitizeEmail(formData.email);
      if (!email) return emptyState;
      const raw = localStorage.getItem(`${LOGIN_SECURITY_STORAGE_KEY}:${email}`);
      if (!raw) return emptyState;
      const parsed = JSON.parse(raw) as LoginSecurityState;
      return {
        failedAttempts: parsed.failedAttempts ?? 0,
        lockUntil: parsed.lockUntil ?? 0,
      };
    } catch {
      return emptyState;
    }
  };

  const saveSecurityState = (state: LoginSecurityState) => {
    const email = sanitizeEmail(formData.email);
    if (!email) return;
    localStorage.setItem(`${LOGIN_SECURITY_STORAGE_KEY}:${email}`, JSON.stringify(state));
  };

  const clearSecurityState = () => {
    const email = sanitizeEmail(formData.email);
    if (!email) return;
    localStorage.removeItem(`${LOGIN_SECURITY_STORAGE_KEY}:${email}`);
  };

  const ensureCaptcha = () => {
    if (captchaChallenge) return;
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    setCaptchaChallenge({ a, b });
    setCaptchaAnswer("");
  };

  const registerFailedAttempt = () => {
    const current = getSecurityState();
    const nextFailedAttempts = current.failedAttempts + 1;
    const shouldLock = nextFailedAttempts >= MAX_FAILED_ATTEMPTS;
    const nextState: LoginSecurityState = {
      failedAttempts: nextFailedAttempts,
      lockUntil: shouldLock ? Date.now() + LOCKOUT_MINUTES * 60 * 1000 : current.lockUntil,
    };
    saveSecurityState(nextState);
    if (nextFailedAttempts >= CAPTCHA_THRESHOLD) {
      ensureCaptcha();
    }
    return nextState;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    const securityState = getSecurityState();
    if (securityState.lockUntil > Date.now()) {
      const minutesLeft = Math.ceil((securityState.lockUntil - Date.now()) / 60000);
      toast.error("Account temporarily locked", {
        description: `Too many failed attempts. Try again in about ${minutesLeft} minute(s).`,
      });
      return;
    }

    if (securityState.failedAttempts >= CAPTCHA_THRESHOLD) {
      ensureCaptcha();
      const expected = captchaChallenge ? captchaChallenge.a + captchaChallenge.b : null;
      if (expected === null || Number(captchaAnswer) !== expected) {
        toast.error("CAPTCHA required", {
          description: "Please solve the challenge before trying again.",
        });
        return;
      }
    }

    setIsLoading(true);

    const { data, error } = await signInWithPassword({
      email: sanitizeEmail(formData.email),
      password: formData.password,
    });

    if (error || !data?.user) {
      const nextState = registerFailedAttempt();
      toast.error("Login failed", {
        description: error?.message || "Unable to authenticate",
      });
      if (nextState.failedAttempts >= MAX_FAILED_ATTEMPTS) {
        toast.error("Security lock enabled", {
          description: `Too many failed attempts. Login locked for ${LOCKOUT_MINUTES} minutes.`,
        });
      }
      setIsLoading(false);
      return;
    }

    try {
      await logLoginActivity(data.user.id, data.user.email || formData.email);
    } catch (logError) {
      if (import.meta.env.DEV) console.warn("Failed to log activity:", logError);
    }

    clearSecurityState();
    setCaptchaChallenge(null);
    setCaptchaAnswer("");
    setIsLoading(false);

    const targetPath = data.isAdmin ? "/admin-dashboard" : "/dashboard";
    toast.success("Welcome back!", {
      description: "You've successfully logged in.",
    });
    navigate(targetPath);
  };

  return (
    <Layout>
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-2 mb-6">
                <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-primary-foreground" />
                </div>
              </Link>
              <h1 className="text-2xl lg:text-3xl font-bold mb-2">Sign In</h1>
              <p className="text-muted-foreground">Access your dashboard securely</p>
            </div>

            <div className="bg-card p-8 rounded-2xl card-shadow">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="info@educoreglobalinstitute.co.ke"
                      className="pl-10"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="password">Password</Label>
                    <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimum 6 characters"
                      className="pl-10 pr-10"
                      minLength={6}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {captchaChallenge && (
                  <div className="space-y-2">
                    <Label htmlFor="captcha">Security Check</Label>
                    <Input
                      id="captcha"
                      inputMode="numeric"
                      placeholder={`What is ${captchaChallenge.a} + ${captchaChallenge.b}?`}
                      value={captchaAnswer}
                      onChange={(e) => setCaptchaAnswer(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember"
                    checked={formData.remember}
                    onCheckedChange={(checked) => setFormData({ ...formData, remember: checked as boolean })}
                  />
                  <Label htmlFor="remember" className="text-sm text-muted-foreground">
                    Remember me for 30 days
                  </Label>
                </div>

                <Button type="submit" className="w-full hero-gradient border-0" size="lg" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              <p className="text-center text-sm text-muted-foreground mt-6">
                Don't have an account?{" "}
                <Link to="/register" className="text-primary font-medium hover:underline">
                  Create one now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;


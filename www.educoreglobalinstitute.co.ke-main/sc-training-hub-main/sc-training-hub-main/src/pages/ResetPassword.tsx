import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Lock, Eye, EyeOff, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { updateUserPassword } from "@/services/authService";
import { validateStrongPassword } from "@/lib/security";

function readRecoveryTokens() {
  const fromHash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const fromSearch = new URLSearchParams(window.location.search);

  const accessToken = fromHash.get("access_token") || fromSearch.get("access_token") || "";
  const refreshToken = fromHash.get("refresh_token") || fromSearch.get("refresh_token") || "";
  const type = fromHash.get("type") || fromSearch.get("type") || "";

  return { accessToken, refreshToken, type };
}

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isValidating, setIsValidating] = useState(true);
  const [hasValidSession, setHasValidSession] = useState(false);

  const tokens = useMemo(() => readRecoveryTokens(), []);

  useEffect(() => {
    const hasTokens = !!tokens.accessToken && !!tokens.refreshToken;
    const recoveryTypeValid = !tokens.type || tokens.type === "recovery";

    if (!hasTokens || !recoveryTypeValid) {
      toast.error("Invalid or expired reset link", {
        description: "Please request a new password reset.",
      });
      navigate("/forgot-password");
      return;
    }

    setHasValidSession(true);
    setIsValidating(false);
  }, [navigate, tokens.accessToken, tokens.refreshToken, tokens.type]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords don't match", {
        description: "Please make sure both passwords are the same.",
      });
      return;
    }

    const passwordValidation = validateStrongPassword(password);
    if (!passwordValidation.isValid) {
      toast.error(passwordValidation.errors[0] || "Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    const { error } = await updateUserPassword({
      password,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });

    if (error) {
      toast.error("Failed to reset password", {
        description: error.message,
      });
      setIsLoading(false);
      return;
    }

    setIsSuccess(true);
    toast.success("Password reset successful!", {
      description: "You can now log in with your new password.",
    });
    setIsLoading(false);

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  if (isSuccess) {
    return (
      <Layout>
        <section className="py-12 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <div className="bg-card p-8 rounded-2xl card-shadow text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h1 className="text-2xl font-bold mb-2">Password Reset Complete</h1>
                <p className="text-muted-foreground mb-6">
                  Your password has been successfully reset. Redirecting you to login...
                </p>
                <Link to="/login">
                  <Button className="hero-gradient border-0">Go to Login</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (isValidating) {
    return (
      <Layout>
        <section className="py-12 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <div className="bg-card p-8 rounded-2xl card-shadow text-center">
                <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
                <h1 className="text-xl font-semibold">Validating reset link...</h1>
                <p className="text-muted-foreground mt-2">Please wait a moment.</p>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (!hasValidSession) {
    return null;
  }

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
              <h1 className="text-2xl lg:text-3xl font-bold mb-2">Reset Your Password</h1>
              <p className="text-muted-foreground">Enter your new password below.</p>
            </div>

            <div className="bg-card p-8 rounded-2xl card-shadow">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="password">New Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimum 6 characters"
                      className="pl-10 pr-10"
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      className="pl-10 pr-10"
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground bg-muted p-3 rounded-lg">
                  Password must be at least 6 characters
                </div>

                <Button type="submit" className="w-full hero-gradient border-0" size="lg" disabled={isLoading}>
                  {isLoading ? "Resetting..." : "Reset Password"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ResetPassword;


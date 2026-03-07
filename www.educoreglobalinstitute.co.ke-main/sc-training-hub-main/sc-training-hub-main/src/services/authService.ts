import { supabase } from "@/integrations/supabase/client";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";
import { validateStrongPassword } from "@/lib/security";

interface SignInParams {
  email: string;
  password: string;
}

interface ApiAuthError {
  message: string;
}

interface ApiAuthResponse<T> {
  data: T | null;
  error: ApiAuthError | null;
}

interface LoginApiData {
  session: Session | null;
  user: Session["user"] | null;
  isAdmin: boolean;
}

interface RegisterApiData {
  session: Session | null;
  user: Session["user"] | null;
}

interface PasswordResetParams {
  password: string;
  accessToken: string;
  refreshToken: string;
}

async function postToAuthApi<T>(path: string, payload: Record<string, unknown>): Promise<ApiAuthResponse<T>> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const json = (await response.json()) as { data?: T; error?: string };

    if (!response.ok) {
      return {
        data: null,
        error: {
          message: json.error || "Authentication request failed",
        },
      };
    }

    return {
      data: (json.data ?? null) as T | null,
      error: null,
    };
  } catch {
    return {
      data: null,
      error: {
        message: "Unable to reach authentication server. Please try again.",
      },
    };
  }
}

export async function signInWithPassword({ email, password }: SignInParams): Promise<ApiAuthResponse<LoginApiData>> {
  const passwordValidation = validateStrongPassword(password);
  if (!passwordValidation.isValid) {
    return {
      data: null,
      error: { message: "Password must be at least 6 characters" },
    };
  }

  const response = await postToAuthApi<LoginApiData>("/api/auth/login", { email, password });
  if (response.error || !response.data) {
    return response;
  }

  if (response.data.session) {
    await supabase.auth.setSession({
      access_token: response.data.session.access_token,
      refresh_token: response.data.session.refresh_token,
    });
  }

  return response;
}

export async function signOut() {
  return supabase.auth.signOut();
}

interface SignUpParams {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  emailRedirectTo: string;
}

export async function signUpWithProfile({
  email,
  password,
  fullName,
  phone,
  emailRedirectTo,
}: SignUpParams): Promise<ApiAuthResponse<RegisterApiData>> {
  const passwordValidation = validateStrongPassword(password);
  if (!passwordValidation.isValid) {
    return {
      data: null,
      error: { message: "Password must be at least 6 characters" },
    };
  }

  const response = await postToAuthApi<RegisterApiData>("/api/auth/register", {
    email,
    password,
    fullName,
    phone,
    emailRedirectTo,
  });

  if (response.error || !response.data) {
    return response;
  }

  if (response.data.session) {
    await supabase.auth.setSession({
      access_token: response.data.session.access_token,
      refresh_token: response.data.session.refresh_token,
    });
  }

  return response;
}

export async function sendPasswordResetEmail(email: string, redirectTo: string) {
  return supabase.auth.resetPasswordForEmail(email, { redirectTo });
}

export async function updateUserPassword(params: PasswordResetParams): Promise<ApiAuthResponse<{ updated: boolean }>> {
  const passwordValidation = validateStrongPassword(params.password);
  if (!passwordValidation.isValid) {
    return {
      data: null,
      error: { message: "Password must be at least 6 characters" },
    };
  }

  return postToAuthApi<{ updated: boolean }>("/api/auth/reset-password", params);
}

export async function getCurrentSession() {
  return supabase.auth.getSession();
}

export async function getAuthenticatorAssuranceLevel(): Promise<{
  currentLevel: string | null;
  nextLevel: string | null;
}> {
  const mfaApi = (supabase.auth as unknown as {
    mfa?: {
      getAuthenticatorAssuranceLevel?: () => Promise<{
        data?: { currentLevel?: string | null; nextLevel?: string | null };
        error?: unknown;
      }>;
    };
  }).mfa;

  if (!mfaApi?.getAuthenticatorAssuranceLevel) {
    return { currentLevel: null, nextLevel: null };
  }

  const { data } = await mfaApi.getAuthenticatorAssuranceLevel();
  return {
    currentLevel: data?.currentLevel ?? null,
    nextLevel: data?.nextLevel ?? null,
  };
}

export function onAuthStateChange(
  callback: (event: AuthChangeEvent, session: Session | null) => void | Promise<void>,
) {
  return supabase.auth.onAuthStateChange(callback);
}

export async function hasAdminRole(userId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });

  return !error && !!data;
}

export async function logLoginActivity(userId: string, email: string) {
  return supabase.from("user_activity_logs").insert({
    user_id: userId,
    email,
    activity_type: "login",
  });
}

export async function logSecurityActivity(
  userId: string,
  email: string,
  activityType:
    | "admin_login"
    | "admin_logout"
    | "admin_payment_approve"
    | "admin_payment_reject"
    | "security_alert",
) {
  return supabase.from("user_activity_logs").insert({
    user_id: userId,
    email,
    activity_type: activityType,
  });
}

export async function fetchUserAdminRole(userId: string) {
  return supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .single();
}

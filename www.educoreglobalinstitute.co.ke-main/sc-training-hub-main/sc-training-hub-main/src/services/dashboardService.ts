import { supabase } from "@/integrations/supabase/client";

export async function fetchAdminDashboardData(limit = 100) {
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  const { data: logsData } = await supabase
    .from("user_activity_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  const { data: paymentsData } = await supabase
    .from("payments")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  const { data: webinarsData } = await supabase
    .from("webinar_registrations")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  return {
    profiles: profilesData || [],
    activityLogs: logsData || [],
    payments: paymentsData || [],
    webinarRegistrations: webinarsData || [],
  };
}

export async function fetchUserDashboardData(userId: string) {
  const { data: paymentsData, error: paymentsError } = await supabase
    .from("payments")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const { data: webinarsData, error: webinarsError } = await supabase
    .from("webinar_registrations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  return {
    payments: paymentsData || [],
    paymentsError,
    webinarRegistrations: webinarsData || [],
    webinarsError,
  };
}

export async function updatePaymentStatus(
  paymentId: string,
  status: "completed" | "failed",
) {
  return supabase
    .from("payments")
    .update({
      payment_status: status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", paymentId)
    .select("*")
    .single();
}

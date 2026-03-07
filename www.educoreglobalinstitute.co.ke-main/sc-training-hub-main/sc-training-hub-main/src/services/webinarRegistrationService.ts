import { supabase } from "@/integrations/supabase/client";

interface WebinarRegistrationPayload {
  userId: string;
  webinarId: string;
  webinarTitle: string;
  webinarDate: string;
  webinarTime: string;
  format: "free" | "paid";
  amount: number;
  paymentStatus: "pending" | "completed";
}

export async function createWebinarRegistration(payload: WebinarRegistrationPayload) {
  return supabase
    .from("webinar_registrations")
    .insert({
      user_id: payload.userId,
      webinar_id: payload.webinarId,
      webinar_title: payload.webinarTitle,
      webinar_date: payload.webinarDate,
      webinar_time: payload.webinarTime,
      format: payload.format,
      amount: payload.amount,
      payment_status: payload.paymentStatus,
    })
    .select("id")
    .single();
}

export async function attachWebinarCheckoutRequest(registrationId: string, checkoutRequestId: string) {
  return supabase
    .from("webinar_registrations")
    .update({ transaction_id: checkoutRequestId })
    .eq("id", registrationId);
}

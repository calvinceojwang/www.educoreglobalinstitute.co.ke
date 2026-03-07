import { supabase } from "@/integrations/supabase/client";

interface MpesaRequest {
  phone: string;
  amount: number;
  transactionDesc: string;
}

interface JobApplicationRequest {
  fullName: string;
  email: string;
  phone: string;
  coverLetter: string;
  linkedIn: string;
  experience: string;
  jobTitle: string;
  department: string;
  location: string;
}

interface WebinarNotificationRequest {
  to: string | undefined;
  webinarName: string;
  date: string;
  time: string;
  amount: number;
}

interface BookingNotificationRequest {
  type:
    | "admin_booking_alert"
    | "invoice_to_company"
    | "invoice_to_individual"
    | "cheque_booking"
    | "card_payment_success";
  to: string;
  data: Record<string, unknown>;
}

export async function initiateMpesaStkPush({
  phone,
  amount,
  transactionDesc,
}: MpesaRequest) {
  return supabase.functions.invoke("mpesa-stk-push", {
    body: {
      phone,
      amount,
      accountReference: "254703916894",
      transactionDesc,
    },
  });
}

export async function submitJobApplication(body: JobApplicationRequest) {
  return supabase.functions.invoke("send-job-application", { body });
}

export async function sendWebinarNotification({
  to,
  webinarName,
  date,
  time,
  amount,
}: WebinarNotificationRequest) {
  return supabase.functions.invoke("send-notification-email", {
    body: {
      type: "webinar_registration",
      to,
      data: {
        webinarName,
        date,
        time,
        amount,
      },
    },
  });
}

export async function sendBookingNotification({
  type,
  to,
  data,
}: BookingNotificationRequest) {
  return supabase.functions.invoke("send-notification-email", {
    body: {
      type,
      to,
      data,
    },
  });
}

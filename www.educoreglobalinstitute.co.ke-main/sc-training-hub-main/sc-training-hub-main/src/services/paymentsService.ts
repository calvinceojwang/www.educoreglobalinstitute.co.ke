import { supabase } from "@/integrations/supabase/client";

interface BasePaymentPayload {
  userId: string | null;
  email: string;
  courseTitle: string;
  amount: number;
  trainingType: "physical" | "virtual";
  trainingDate: string;
  trainingTime: string;
}

interface PendingMpesaPaymentPayload extends BasePaymentPayload {
  transactionId: string;
}

interface PendingPaymentRequestPayload extends BasePaymentPayload {
  paymentMethod: "invoice_company" | "invoice_me" | "cheque" | "pay_online";
  transactionId?: string | null;
}

interface BookingPaymentPayload extends BasePaymentPayload {
  paymentMethod: "cheque" | "invoice_me" | "invoice_company" | "card" | "mpesa";
  paymentStatus: "pending" | "pending_review" | "completed" | "failed" | "refunded";
  metadata: Record<string, unknown>;
}

export async function createPendingMpesaPayment(payload: PendingMpesaPaymentPayload) {
  return supabase.from("payments").insert({
    user_id: payload.userId,
    email: payload.email,
    course_title: payload.courseTitle,
    amount: payload.amount,
    currency: "KES",
    payment_method: "mpesa",
    payment_status: "pending",
    transaction_id: payload.transactionId,
    training_type: payload.trainingType,
    training_date: payload.trainingDate,
    training_time: payload.trainingTime,
  });
}

export async function createPendingPaymentRequest(payload: PendingPaymentRequestPayload) {
  return supabase.from("payments").insert({
    user_id: payload.userId,
    email: payload.email,
    course_title: payload.courseTitle,
    amount: payload.amount,
    currency: "KES",
    payment_method: payload.paymentMethod,
    payment_status: "pending",
    transaction_id: payload.transactionId ?? null,
    training_type: payload.trainingType,
    training_date: payload.trainingDate,
    training_time: payload.trainingTime,
  });
}

export async function createBookingPayment(payload: BookingPaymentPayload) {
  const reference = `EDU-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const serialized = `BOOKING_REF:${reference};META:${JSON.stringify(payload.metadata)}`;

  const firstAttempt = await supabase
    .from("payments")
    .insert({
      user_id: payload.userId,
      email: payload.email,
      course_title: payload.courseTitle,
      amount: payload.amount,
      currency: "KES",
      payment_method: payload.paymentMethod,
      payment_status: payload.paymentStatus,
      transaction_id: serialized,
      training_type: payload.trainingType,
      training_date: payload.trainingDate,
      training_time: payload.trainingTime,
    })
    .select()
    .single();

  if (!firstAttempt.error) {
    return firstAttempt;
  }

  // Backward compatibility for databases that still only allow ('card','mpesa')
  if ((firstAttempt.error.message || "").includes("payments_payment_method_check")) {
    return supabase
      .from("payments")
      .insert({
        user_id: payload.userId,
        email: payload.email,
        course_title: payload.courseTitle,
        amount: payload.amount,
        currency: "KES",
        payment_method: "card",
        payment_status: payload.paymentStatus,
        transaction_id: serialized,
        training_type: payload.trainingType,
        training_date: payload.trainingDate,
        training_time: payload.trainingTime,
      })
      .select()
      .single();
  }

  return firstAttempt;
}

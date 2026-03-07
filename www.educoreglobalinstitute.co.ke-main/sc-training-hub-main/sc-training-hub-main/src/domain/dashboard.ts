export interface DashboardPayment {
  id: string;
  course_title: string;
  amount: number;
  currency: string;
  payment_method: string;
  payment_status: string;
  training_date: string | null;
  training_time: string | null;
  training_type: string | null;
  created_at: string;
  transaction_id: string | null;
}

export interface DashboardWebinarRegistration {
  id: string;
  webinar_title: string;
  webinar_date: string;
  webinar_time: string;
  format: string;
  amount: number;
  payment_status: string;
  created_at: string;
}

export type WebinarFormat = "free" | "paid";
export type WebinarStatus = "draft" | "scheduled" | "live" | "completed" | "cancelled";

export interface Webinar {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  format: WebinarFormat;
  price?: number;
  status: WebinarStatus;
  participants: number;
  instructor: string;
  category: string;
  image: string;
}

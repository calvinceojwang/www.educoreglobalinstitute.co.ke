import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRating(rating: number): string {
  // Normalize floating-point precision before final one-decimal rendering.
  const normalized = Math.round((rating + Number.EPSILON) * 10) / 10;
  return normalized.toFixed(1);
}

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function parsePrice(priceStr: string): number {
  const numeric = parseInt(priceStr.replace(/[^0-9]/g, ""), 10);
  return Number.isNaN(numeric) ? 0 : numeric;
}

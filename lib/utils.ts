import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_PHONE = "918838795836";

export function createWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message.trim())}`;
}

export function generateTripEnquiryMessage(params: {
  destination?: string;
  travelers?: string;
  duration?: string;
  style?: string;
  packageName?: string;
}): string {
  if (params.packageName) {
    return `Hi Explorekey Holidays! I'm interested in the "${params.packageName}" package (${params.duration || "Standard"}). Please share the custom itinerary and quotation details.`;
  }
  const dest = params.destination ? ` to ${params.destination}` : "";
  const who = params.travelers ? ` for ${params.travelers.toLowerCase()}` : "";
  const days = params.duration ? ` for ${params.duration}` : "";
  const style = params.style ? ` (${params.style} travel style)` : "";
  return `Hi Explorekey Holidays! I'm planning an escape${dest}${who}${days}${style}. Could you please share the available options and pricing?`;
}
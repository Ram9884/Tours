"use client";
import React from "react";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function FloatingWhatsApp() {
  return (
    <>
      <div className="hidden sm:block fixed bottom-6 right-6 z-40">
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 rounded-full bg-forest text-cream border border-gold/40 shadow-2xl">
          <MessageCircle className="w-4 h-4 text-gold fill-gold" />
          <span className="text-xs font-bold">Plan on WhatsApp</span>
        </a>
      </div>
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-forest p-3 border-t border-forest-light">
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gold text-forest font-bold text-xs uppercase">
          <MessageCircle className="w-4 h-4 fill-forest" />
          <span>Plan My Trip on WhatsApp</span>
        </a>
      </div>
    </>
  );
}
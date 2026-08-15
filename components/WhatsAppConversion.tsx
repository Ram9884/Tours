import React from "react";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function WhatsAppConversion() {
  return (
    <section className="py-20 bg-forest-dark text-cream">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-cream mb-4">Already know where you want to go?</h2>
        <p className="text-sm text-cream/80 max-w-xl mx-auto mb-8">Tell us your destination and dates. We'll share a complete itinerary and quotation on WhatsApp.</p>
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a holiday.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase hover:bg-gold-hover transition-all">
          <MessageCircle className="w-4 h-4 fill-forest" />
          <span>Plan My Holiday on WhatsApp (+91 88387 95836)</span>
        </a>
      </div>
    </section>
  );
}
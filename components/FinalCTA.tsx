import React from "react";
import Link from "next/link";
import { createWhatsAppLink } from "@/lib/utils";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-forest text-center text-cream">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-cream mb-4">Your next holiday is closer than you think.</h2>
        <p className="text-sm text-cream/80 mb-8">One message is all it takes to start planning your escape.</p>
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'm ready to plan my trip.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase">
          <span>Plan My Holiday →</span>
        </a>
      </div>
    </section>
  );
}
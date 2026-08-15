import React from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/lib/data";
import { ArrowUpRight, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "All Destinations | Explorekey Holidays",
  description: "Curated holidays in Munnar, Kodaikanal, Kerala, Ooty, Pondicherry and Goa."
};

export default function DestinationsPage() {
  return (
    <div className="pt-28 pb-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-mutedGreen text-xs font-bold uppercase tracking-[0.2em] block mb-2">Explore South India</span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-forest tracking-tight">Curated Destinations</h1>
          <p className="mt-3 text-base text-charcoal/70">From misty tea valleys and cool pine forests to tranquil emerald backwaters. Select any destination for full itinerary plans.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="bg-white rounded-2xl overflow-hidden border border-cream-dark shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${dest.heroImage}')` }} />
                  <div className="absolute top-3 right-3 bg-forest-dark/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-gold">
                    {dest.idealDuration}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-heading font-bold text-2xl text-forest group-hover:text-gold-hover transition-colors">{dest.name}</h2>
                  <p className="mt-2 text-xs sm:text-sm text-charcoal/70 leading-relaxed">{dest.shortDesc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dest.highlights.slice(0, 3).map((hl, i) => (
                      <span key={i} className="text-[11px] bg-cream px-2.5 py-1 rounded-md text-charcoal font-medium">{hl}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link href={`/destinations/${dest.slug}`} prefetch={true} className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-forest text-gold hover:bg-forest-light font-heading font-bold text-xs uppercase tracking-wider transition-all">
                  <span>Explore {dest.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
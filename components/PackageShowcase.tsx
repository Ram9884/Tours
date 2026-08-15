import React from "react";
import Link from "next/link";
import { PACKAGES } from "@/lib/data";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink, generateTripEnquiryMessage } from "@/lib/utils";

export default function PackageShowcase() {
  return (
    <section id="packages" className="py-24 bg-cream-light border-y border-cream-dark">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-heading font-extrabold text-3xl text-forest mb-12">Trips worth taking.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden border border-cream-dark p-5 flex flex-col justify-between">
              <div>
                <div className="relative h-44 rounded-xl overflow-hidden mb-4">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${pkg.image}')` }} />
                </div>
                <span className="text-[11px] font-bold text-mutedGreen uppercase">{pkg.destination}</span>
                <h3 className="font-heading font-bold text-lg text-forest mt-1">{pkg.title}</h3>
                <span className="text-xs text-charcoal/60 block mt-1">{pkg.duration}</span>
              </div>
              <div className="mt-6">
                <a href={createWhatsAppLink(generateTripEnquiryMessage({ packageName: pkg.title, duration: pkg.duration }))} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-forest text-gold font-bold text-xs uppercase">
                  <MessageCircle className="w-4 h-4 fill-gold" />
                  <span>Get Custom Quote</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { DESTINATIONS } from "@/lib/data";
import { createWhatsAppLink, generateTripEnquiryMessage } from "@/lib/utils";
import { Clock, Calendar, Check, MessageCircle, ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export default function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const dest = DESTINATIONS.find((d) => d.slug === params.slug);
  if (!dest) notFound();

  const whatsappUrl = createWhatsAppLink(generateTripEnquiryMessage({ destination: dest.name, duration: dest.idealDuration }));

  return (
    <div className="bg-cream min-h-screen pb-24">
      <section className="relative h-[65vh] min-h-[440px] flex items-end justify-start bg-forest">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${dest.heroImage}')` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full text-cream">
          <Link href="/destinations" prefetch={true} className="inline-flex items-center gap-1.5 text-xs text-gold hover:text-cream font-bold uppercase tracking-wider mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span>All Destinations</span>
          </Link>
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-cream tracking-tight">{dest.name}</h1>
          <p className="mt-2 text-base sm:text-xl text-cream/90 max-w-2xl font-light">{dest.tagline}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white p-8 rounded-2xl border border-cream-dark shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-forest mb-4">About {dest.name}</h2>
              <p className="text-sm text-charcoal/80 leading-relaxed mb-6">{dest.shortDesc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.gallery.map((img, idx) => (
                  <div key={idx} className="relative h-48 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${img}')` }} />
                  </div>
                ))}
              </div>
            </section>
            
            <section className="bg-white p-8 rounded-2xl border border-cream-dark shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-forest mb-4">Suggested Day-by-Day Itinerary</h2>
              <div className="space-y-4">
                {dest.suggestedItinerary.map((day, idx) => (
                  <div key={idx} className="border-l-2 border-gold pl-4 py-1">
                    <span className="font-heading font-bold text-sm text-forest block">{day.day}: {day.title}</span>
                    <span className="text-xs text-charcoal/70">{day.desc}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-forest text-cream p-8 rounded-2xl border border-gold/30 shadow-xl space-y-6">
              <h3 className="font-heading font-bold text-2xl">Plan your {dest.name} Escape</h3>
              <p className="text-xs text-cream/70">Customized vehicle pickup, scenic accommodations, and activity pacing to your exact needs.</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase hover:bg-gold-hover transition-all">
                <MessageCircle className="w-4 h-4 fill-forest" />
                <span>Get WhatsApp Quotation</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
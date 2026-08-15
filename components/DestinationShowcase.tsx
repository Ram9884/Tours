"use client";
import React, { useState } from "react";
import Link from "next/link";
import { DESTINATIONS, Destination } from "@/lib/data";
import { ArrowUpRight, MapPin, Clock, Check, MessageCircle, X } from "lucide-react";
import { createWhatsAppLink, generateTripEnquiryMessage } from "@/lib/utils";

export default function DestinationShowcase() {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);

  return (
    <section className="py-24 bg-forest text-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] block mb-2">Curated South India Escapes</span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-cream">Where will your story take you?</h2>
          </div>
          <Link href="/destinations" prefetch={true} className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase text-gold hover:text-cream">
            <span>View All Destinations</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="relative rounded-2xl overflow-hidden min-h-[380px] border border-forest-light/40 group bg-forest-dark flex flex-col justify-between shadow-lg">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${dest.heroImage}')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/50 to-transparent" />
              
              <div className="relative z-10 p-6 flex justify-between items-start">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-dark/80 backdrop-blur-md text-[11px] font-semibold text-gold border border-gold/20">
                  <MapPin className="w-3 h-3" />
                  {dest.name}
                </span>
                <span className="text-xs text-cream/80 bg-forest-dark/70 px-2.5 py-1 rounded-full">{dest.idealDuration}</span>
              </div>

              <div className="relative z-10 p-6 pt-0">
                <h3 className="font-heading font-bold text-2xl text-cream group-hover:text-gold transition-colors">{dest.name}</h3>
                <p className="text-xs text-cream/80 mt-1 line-clamp-2">{dest.tagline}</p>
                
                <div className="mt-4 pt-3 border-t border-cream/15 flex items-center justify-between gap-2">
                  <button onClick={() => setSelectedDest(dest)} className="px-4 py-2 rounded-lg bg-gold text-forest font-bold text-xs uppercase hover:bg-gold-hover transition-all">
                    Quick Itinerary
                  </button>
                  <Link href={`/destinations/${dest.slug}`} prefetch={true} className="text-xs font-bold uppercase text-gold hover:text-cream flex items-center gap-1">
                    <span>Full Guide</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAST MODAL RENDER */}
      {selectedDest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/85 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-charcoal">
            <button onClick={() => setSelectedDest(null)} className="absolute top-4 right-4 z-10 p-2 rounded-full bg-forest text-cream hover:bg-gold hover:text-forest transition-colors">
              <X className="w-4 h-4" />
            </button>
            <div className="relative h-56">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${selectedDest.heroImage}')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              <div className="absolute bottom-4 left-6 text-cream">
                <span className="text-xs text-gold font-bold uppercase">{selectedDest.idealDuration}</span>
                <h3 className="font-heading font-bold text-2xl mt-0.5">{selectedDest.name}</h3>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-sm text-charcoal/80">{selectedDest.shortDesc}</p>
              <div>
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-forest mb-3">Highlights</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedDest.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-charcoal/80 bg-cream-light p-2 rounded-lg">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
              <a href={createWhatsAppLink(generateTripEnquiryMessage({ destination: selectedDest.name, duration: selectedDest.idealDuration }))} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase">
                <MessageCircle className="w-4 h-4 fill-forest" />
                <span>Get Itinerary & Quote on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
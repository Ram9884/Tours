"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function Hero() {
  const whatsappHeroLink = createWhatsAppLink("Hi Explorekey Holidays! I just explored your website and want to plan my next vacation.");
  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center bg-forest overflow-hidden pt-20 pb-12">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1920&auto=format&fit=crop')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/60 to-forest/40" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-dark/70 border border-gold/40 backdrop-blur-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cream">The Journey Starts Here</span>
        </div>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl text-cream tracking-tight leading-[1.08] max-w-4xl">
          Your next escape <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cream via-gold-light to-gold">starts here.</span>
        </h1>
        <p className="mt-5 text-base sm:text-xl text-cream/80 max-w-2xl font-normal leading-relaxed">
          Curated holidays. Beautiful destinations. Hassle-free travel designed around your pace and budget.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link href="/destinations" prefetch={true} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gold text-forest font-heading font-bold text-sm tracking-wide uppercase hover:bg-gold-hover transition-all">
            <span>Explore Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a href={whatsappHeroLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-forest-light/80 border border-cream/20 text-cream font-heading font-bold text-sm tracking-wide uppercase backdrop-blur-sm hover:border-gold hover:text-gold transition-all">
            <MessageCircle className="w-4 h-4 text-gold fill-gold" />
            <span>Plan My Trip on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
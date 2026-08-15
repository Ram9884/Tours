import React from "react";
import Link from "next/link";
import { Compass, Instagram, MessageCircle, MapPin, Phone, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream pt-16 pb-12 border-t border-charcoal-light relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-charcoal-light/60">
          
          {/* Brand Col */}
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5" prefetch={true}>
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-forest">
                <Compass className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-base tracking-tight text-cream leading-tight">
                  EXPLOREKEY <span className="text-gold">HOLIDAYS</span>
                </span>
                <span className="text-[9px] tracking-[0.2em] uppercase font-semibold text-gold leading-none">
                  The Journey Starts Here
                </span>
              </div>
            </Link>
            
            <p className="text-xs text-cream/70 leading-relaxed max-w-sm">
              Boutique holiday tour company based in Tamil Nadu. We specialize in personalized, budget-conscious, and premium hill & coastal getaways across South India.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.instagram.com/explorekey_holidays/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest border border-gold/30 text-gold text-xs font-semibold hover:bg-gold hover:text-forest transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>10.7K+ on Instagram</span>
              </a>
              <span className="text-[11px] text-cream/50">@explorekey_holidays</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-gold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-cream/70">
              <li>
                <Link href="/" prefetch={true} className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/destinations" prefetch={true} className="hover:text-gold transition-colors">
                  All Destinations
                </Link>
              </li>
              <li>
                <Link href="/packages" prefetch={true} className="hover:text-gold transition-colors">
                  Curated Packages
                </Link>
              </li>
              <li>
                <Link href="/#experiences" className="hover:text-gold transition-colors">
                  Travel Styles
                </Link>
              </li>
              <li>
                <Link href="/#trip-finder" className="hover:text-gold transition-colors">
                  Trip Finder Tool
                </Link>
              </li>
              <li>
                <Link href="/contact" prefetch={true} className="hover:text-gold transition-colors">
                  Contact & Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Escapes */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-gold">
              Popular Escapes
            </h4>
            <ul className="space-y-2 text-xs text-cream/70">
              <li>
                <Link href="/destinations/munnar" prefetch={true} className="hover:text-gold transition-colors">
                  Munnar Tea Hills
                </Link>
              </li>
              <li>
                <Link href="/destinations/kodaikanal" prefetch={true} className="hover:text-gold transition-colors">
                  Kodaikanal Pines
                </Link>
              </li>
              <li>
                <Link href="/destinations/kerala" prefetch={true} className="hover:text-gold transition-colors">
                  Alleppey Houseboats
                </Link>
              </li>
              <li>
                <Link href="/destinations/ooty" prefetch={true} className="hover:text-gold transition-colors">
                  Ooty & Coonoor
                </Link>
              </li>
              <li>
                <Link href="/destinations/pondicherry" prefetch={true} className="hover:text-gold transition-colors">
                  Pondicherry Coastal
                </Link>
              </li>
              <li>
                <Link href="/destinations/goa" prefetch={true} className="hover:text-gold transition-colors">
                  Goa Getaway
                </Link>
              </li>
            </ul>
          </div>

          {/* Business & Support Details */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-gold">
              Direct Desk
            </h4>
            <div className="space-y-2.5 text-xs text-cream/80">
              <a
                href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan an upcoming holiday.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cream hover:text-gold transition-colors group"
              >
                <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                <span>+91 88387 95836</span>
              </a>

              <div className="flex items-start gap-2 text-cream/70">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-cream">9:00 AM – 9:00 PM IST</span>
                  <span className="text-[11px] text-cream/50">Daily WhatsApp Support</span>
                </div>
              </div>

              <div className="flex items-start gap-2 text-cream/70">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-cream">Pennadam, Tamil Nadu</span>
                  <span className="text-[11px] text-cream/50">India · Pincode: 606105</span>
                </div>
              </div>

              <div className="pt-2 border-t border-charcoal-light/60 flex items-center gap-1.5 text-[11px] text-gold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified WhatsApp Business</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-cream/50 gap-4">
          <div>
            © {new Date().getFullYear()} Explorekey Holidays. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Operating from Pennadam, TN</span>
            <span className="hidden sm:inline">•</span>
            <a
              href="https://www.instagram.com/explorekey_holidays/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors flex items-center gap-1"
            >
              <span>Instagram Profile</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
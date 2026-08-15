"use client";

import React, { useState } from "react";
import { MessageCircle, Phone, Instagram, MapPin, Clock, ShieldCheck, Sparkles, Send, ChevronDown, CheckCircle2 } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function ContactPage() {
  const [dest, setDest] = useState("");
  const [pickupCity, setPickupCity] = useState("");
  const [dates, setDates] = useState("");
  const [count, setCount] = useState("");
  const [travelStyle, setTravelStyle] = useState("Comfortable Standard");
  const [note, setNote] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Explorekey Holidays!\n\nI would like to request a custom holiday quotation.\n\n` +
      `📍 Destination: ${dest || "Flexible / Need Suggestions"}\n` +
      `🚗 Pickup Hub: ${pickupCity || "Chennai / Nearby"}\n` +
      `📅 Travel Dates: ${dates || "Flexible"}\n` +
      `👥 Travelers: ${count || "2 Adults"}\n` +
      `✨ Travel Style: ${travelStyle}\n` +
      `📝 Notes/Requirements: ${note || "Standard scenic sightseeing"}\n\n` +
      `Please share available itineraries, vehicle options, and pricing breakdown.`;

    window.open(createWhatsAppLink(msg), "_blank");
  };

  const faqs = [
    {
      q: "How fast do you respond to WhatsApp enquiries?",
      a: "Our team typically reviews your destination preferences and replies with customized options within 30 to 60 minutes during standard operating hours (9:00 AM – 9:00 PM IST)."
    },
    {
      q: "Which cities do you provide pickup & cab transfers from?",
      a: "We arrange private cab pickups and station/airport transfers from major transit hubs including Chennai, Trichy, Madurai, Coimbatore, Bangalore, and Kochi."
    },
    {
      q: "Can the itinerary be tailored for couples or elderly parents?",
      a: "Yes. Every itinerary is fully customized. We adjust driving durations, choose ground-floor resort stays, and tailor sightseeing intensity to your comfort."
    },
    {
      q: "How does payment and booking confirmation work?",
      a: "Once you finalize your custom plan on WhatsApp, we share a transparent schedule breakdown and confirmation voucher. There are no hidden fees or surge costs."
    }
  ];

  return (
    <div className="pt-28 pb-24 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest text-gold text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Direct Travel Planning Desk
          </div>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-forest tracking-tight">
            Let&apos;s build your itinerary.
          </h1>
          <p className="mt-3 text-base text-charcoal/70 leading-relaxed">
            Have questions about a destination or ready for a personalized quote? Message Explorekey Holidays directly on WhatsApp or submit your preferences below.
          </p>
        </div>

        {/* Top Info & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Business Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Contact Card */}
            <div className="bg-forest text-cream p-8 rounded-3xl border border-gold/30 shadow-xl space-y-6">
              <div>
                <span className="text-gold text-xs font-bold uppercase tracking-widest block mb-1">
                  Official Communication
                </span>
                <h2 className="font-heading font-bold text-2xl text-cream">
                  Explorekey Holidays
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm pt-2">
                <a
                  href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a holiday.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3 rounded-xl bg-forest-light/50 border border-forest-light hover:border-gold/50 transition-colors group"
                >
                  <div className="p-2.5 rounded-lg bg-forest text-gold shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-cream/60 uppercase font-semibold">WhatsApp Enquiry Desk</span>
                    <span className="font-bold text-base text-cream group-hover:text-gold transition-colors">+91 88387 95836</span>
                    <span className="block text-[11px] text-gold mt-0.5">Instant WhatsApp chat available</span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/explorekey_holidays/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3 rounded-xl bg-forest-light/50 border border-forest-light hover:border-gold/50 transition-colors group"
                >
                  <div className="p-2.5 rounded-lg bg-forest text-gold shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-cream/60 uppercase font-semibold">Instagram Community</span>
                    <span className="font-bold text-cream group-hover:text-gold transition-colors">@explorekey_holidays</span>
                    <span className="block text-[11px] text-cream/60 mt-0.5">10.7K+ active travel audience</span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-forest-light/30 border border-forest-light/40">
                  <div className="p-2.5 rounded-lg bg-forest text-gold shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-cream/60 uppercase font-semibold">Working Hours</span>
                    <span className="font-bold text-cream">9:00 AM – 9:00 PM IST</span>
                    <span className="block text-[11px] text-cream/60 mt-0.5">Monday through Sunday (All 7 Days)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-forest-light/30 border border-forest-light/40">
                  <div className="p-2.5 rounded-lg bg-forest text-gold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-cream/60 uppercase font-semibold">Operating Base</span>
                    <span className="font-bold text-cream">Pennadam, Tamil Nadu, India</span>
                    <span className="block text-[11px] text-cream/60 mt-0.5">Cuddalore District · Pincode: 606105</span>
                  </div>
                </div>
              </div>

              {/* Transit badge */}
              <div className="p-4 rounded-xl bg-forest-dark border border-forest-light/50 space-y-1.5">
                <span className="text-[11px] font-bold text-gold uppercase tracking-wider block">
                  Popular Departure / Pickup Points:
                </span>
                <p className="text-xs text-cream/70 leading-relaxed">
                  Chennai · Trichy · Madurai · Coimbatore · Bangalore · Kochi
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Quote Builder */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-cream-dark shadow-md">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-heading font-bold text-2xl text-forest">
                  Request a Custom Quotation
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-gold/20 text-forest px-2.5 py-1 rounded-full">
                  Step 1 of 1
                </span>
              </div>
              <p className="text-xs text-charcoal/60 mb-8">
                Fill your travel preferences below. Clicking &quot;Generate WhatsApp Request&quot; prepares an organized message directly on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Destination & Pickup Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
                      Destination Preference
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Munnar, Kodaikanal, Alleppey"
                      value={dest}
                      onChange={(e) => setDest(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-cream-light border border-cream-dark text-xs sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-forest transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
                      Your Pickup City / Station
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Chennai, Trichy, Coimbatore"
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-cream-light border border-cream-dark text-xs sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-forest transition-colors"
                    />
                  </div>
                </div>

                {/* Dates & Traveler Count Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
                      Approximate Travel Dates / Month
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Next weekend / Mid-December"
                      value={dates}
                      onChange={(e) => setDates(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-cream-light border border-cream-dark text-xs sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-forest transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
                      Number of Travelers
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Couple (2) / 4 Friends / Family of 5"
                      value={count}
                      onChange={(e) => setCount(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-cream-light border border-cream-dark text-xs sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-forest transition-colors"
                    />
                  </div>
                </div>

                {/* Travel Style Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-2">
                    Travel Style
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {["Budget-Friendly", "Comfortable Standard", "Premium Leisure"].map((style) => (
                      <button
                        type="button"
                        key={style}
                        onClick={() => setTravelStyle(style)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                          travelStyle === style
                            ? "bg-forest text-gold border-forest shadow-sm"
                            : "bg-cream-light text-charcoal/80 border-cream-dark hover:border-forest/40"
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specific Notes */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
                    Special Requests or Sightseeing Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us if you need campfire arrangements, private sedan/SUV, tea estate stays, or specific viewpoints..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-cream-light border border-cream-dark text-xs sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-forest transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-xl bg-gold text-forest font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-gold-hover shadow-lg transition-transform hover:scale-[1.01]"
                >
                  <MessageCircle className="w-4 h-4 fill-forest" />
                  <span>Generate WhatsApp Request (+91 88387 95836)</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-charcoal/50 text-center pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-mutedGreen shrink-0" />
                  <span>Direct connection to Explorekey Holidays. Zero spam, zero automation traps.</span>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-mutedGreen text-xs font-bold uppercase tracking-[0.2em] block mb-2">
              Common Questions
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-forest">
              Everything you need to know before booking
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-cream-dark overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-heading font-bold text-sm sm:text-base text-forest">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-forest transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-gold-hover" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-charcoal/70 leading-relaxed border-t border-cream-light pt-3 animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
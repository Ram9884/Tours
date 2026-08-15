"use client";
import React, { useState } from "react";
import { MessageCircle, Sparkles, Check, ArrowRight, RotateCcw } from "lucide-react";
import { generateTripEnquiryMessage, createWhatsAppLink } from "@/lib/utils";

const STEP_OPTIONS = {
  destinations: ["Hills (Munnar / Kodai / Ooty)", "Kerala Backwaters", "Beach & Coastal", "Custom Destination"],
  travelers: ["Couple", "Family", "Friends Group", "Solo Explorer"],
  durations: ["Weekend (2 Days)", "3–4 Days", "5–7 Days", "7+ Days"],
  styles: ["Budget-Friendly", "Comfortable Standard", "Premium Leisure"],
};

export default function TripFinder() {
  const [step, setStep] = useState(1);
  const [selectedDestination, setSelectedDestination] = useState(STEP_OPTIONS.destinations[0]);
  const [selectedTraveler, setSelectedTraveler] = useState(STEP_OPTIONS.travelers[0]);
  const [selectedDuration, setSelectedDuration] = useState(STEP_OPTIONS.durations[1]);
  const [selectedStyle, setSelectedStyle] = useState(STEP_OPTIONS.styles[1]);
  const [completed, setCompleted] = useState(false);

  const whatsappUrl = createWhatsAppLink(
    generateTripEnquiryMessage({
      destination: selectedDestination,
      travelers: selectedTraveler,
      duration: selectedDuration,
      style: selectedStyle,
    })
  );

  return (
    <section id="trip-finder" className="py-20 bg-cream-light">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest text-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Trip Discovery
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-forest tracking-tight">Find your escape.</h2>
        </div>
        <div className="bg-white rounded-2xl shadow-xl border border-cream-dark p-6 sm:p-10">
          {!completed ? (
            <div>
              <div className="mb-6 flex justify-between items-center text-xs font-bold text-mutedGreen">
                <span>Step {step} of 4</span>
              </div>
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-forest">Where would you like to escape to?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {STEP_OPTIONS.destinations.map((d) => (
                      <button key={d} onClick={() => setSelectedDestination(d)} className={`p-4 text-left rounded-xl border text-sm font-medium ${selectedDestination === d ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setStep(2)} className="mt-4 px-6 py-2.5 rounded-full bg-forest text-gold font-bold text-xs uppercase">Next Step →</button>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-forest">Who is traveling?</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {STEP_OPTIONS.travelers.map((t) => (
                      <button key={t} onClick={() => setSelectedTraveler(t)} className={`p-4 text-left rounded-xl border text-sm font-medium ${selectedTraveler === t ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4">
                    <button onClick={() => setStep(1)} className="text-xs text-charcoal/60">← Back</button>
                    <button onClick={() => setStep(3)} className="px-6 py-2.5 rounded-full bg-forest text-gold font-bold text-xs uppercase">Next Step →</button>
                  </div>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-forest">Trip Duration?</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {STEP_OPTIONS.durations.map((dur) => (
                      <button key={dur} onClick={() => setSelectedDuration(dur)} className={`p-4 text-left rounded-xl border text-sm font-medium ${selectedDuration === dur ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}`}>
                        {dur}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4">
                    <button onClick={() => setStep(2)} className="text-xs text-charcoal/60">← Back</button>
                    <button onClick={() => setStep(4)} className="px-6 py-2.5 rounded-full bg-forest text-gold font-bold text-xs uppercase">Next Step →</button>
                  </div>
                </div>
              )}
              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-forest">Preferred Style?</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {STEP_OPTIONS.styles.map((s) => (
                      <button key={s} onClick={() => setSelectedStyle(s)} className={`p-4 text-left rounded-xl border text-sm font-medium ${selectedStyle === s ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4">
                    <button onClick={() => setStep(3)} className="text-xs text-charcoal/60">← Back</button>
                    <button onClick={() => setCompleted(true)} className="px-6 py-2.5 rounded-full bg-gold text-forest font-bold text-xs uppercase">Find My Trip</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center space-y-6">
              <h3 className="font-heading font-extrabold text-2xl text-forest">Customized Plan Ready!</h3>
              <p className="text-sm text-charcoal/80">Selected: {selectedDestination} · {selectedTraveler} · {selectedDuration}</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase">
                <MessageCircle className="w-4 h-4 fill-forest" />
                <span>Plan this on WhatsApp</span>
              </a>
              <div>
                <button onClick={() => { setCompleted(false); setStep(1); }} className="text-xs text-charcoal/50">Reset Preferences</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
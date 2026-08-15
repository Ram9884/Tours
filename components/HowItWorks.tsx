import React from "react";
export default function HowItWorks() {
  const steps = [
    { step: "01", title: "Tell us your plan", desc: "Choose destination, dates and group preferences." },
    { step: "02", title: "Get your itinerary", desc: "Receive a tailored schedule crafted for you on WhatsApp." },
    { step: "03", title: "Confirm your journey", desc: "Finalize stay and vehicle arrangements directly." },
    { step: "04", title: "Enjoy the journey", desc: "Relax and experience the mountains and backwaters." }
  ];
  return (
    <section className="py-24 bg-cream text-charcoal">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-forest mb-12">From idea to itinerary.</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((s, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-xl bg-forest text-gold flex items-center justify-center font-bold mb-4">{s.step}</div>
              <h3 className="font-heading font-bold text-base text-forest mb-1">{s.title}</h3>
              <p className="text-xs text-charcoal/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
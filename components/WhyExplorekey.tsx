import React from "react";
export default function WhyExplorekey() {
  const items = [
    { num: "01", title: "Thoughtfully Planned", desc: "Trips structured around what matters most to you without rush." },
    { num: "02", title: "Budget-Conscious", desc: "Designed around your expectations and budget with clear pricing." },
    { num: "03", title: "Local Guidance", desc: "Practical destination knowledge across Tamil Nadu & Kerala." },
    { num: "04", title: "One Point of Contact", desc: "Direct WhatsApp support from initial chat to journey end." }
  ];
  return (
    <section id="why-us" className="py-24 bg-forest text-cream">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl mb-12">Travel should feel exciting.<br />Planning shouldn't feel complicated.</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((i, idx) => (
            <div key={idx} className="bg-forest-light/30 border border-forest-light/60 p-6 rounded-2xl">
              <span className="text-gold font-bold text-xl block mb-2">{i.num}</span>
              <h3 className="font-heading font-bold text-lg text-cream mb-2">{i.title}</h3>
              <p className="text-xs text-cream/70">{i.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
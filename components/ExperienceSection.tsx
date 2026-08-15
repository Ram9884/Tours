import React from "react";
export default function ExperienceSection() {
  const experiences = [
    { title: "Weekend Escapes", desc: "Short getaways when you need a quick reset.", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800" },
    { title: "Family Holidays", desc: "Spacious stays and relaxed pacing for everyone.", img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800" },
    { title: "Couple Getaways", desc: "Misty heights and quiet plantation homestays.", img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800" },
    { title: "Custom Holidays", desc: "Tailored routes and vehicles around your needs.", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800" }
  ];
  return (
    <section id="experiences" className="py-24 bg-cream text-charcoal">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-forest text-center mb-12">Choose your kind of escape.</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((e, idx) => (
            <div key={idx} className="relative rounded-2xl overflow-hidden min-h-[340px] flex flex-col justify-end p-6 bg-forest text-cream">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${e.img}')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              <div className="relative z-10">
                <h3 className="font-heading font-bold text-xl">{e.title}</h3>
                <p className="text-xs text-cream/80 mt-1">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
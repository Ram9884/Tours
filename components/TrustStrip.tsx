import React from "react";
import { Users, Compass, Sliders, MessageCircle } from "lucide-react";

export default function TrustStrip() {
  const items = [
    { icon: Users, value: "10.7K+", label: "Instagram Community", sub: "@explorekey_holidays" },
    { icon: Compass, value: "Curated", label: "Holiday Experiences", sub: "Munnar, Kodai, Kerala" },
    { icon: Sliders, value: "Tailor-Made", label: "Trip Planning", sub: "For couples, friends & family" },
    { icon: MessageCircle, value: "Direct Access", label: "WhatsApp Guidance", sub: "+91 88387 95836" }
  ];
  return (
    <section className="bg-charcoal text-cream py-8 border-b border-charcoal-light relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-forest text-gold border border-mutedGreen/20">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-heading font-bold text-lg text-cream">{item.value}</div>
                  <div className="text-xs font-medium text-cream/80">{item.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
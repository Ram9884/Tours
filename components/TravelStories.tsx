import React from "react";
export default function TravelStories() {
  const photos = [
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600",
    "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=600",
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600",
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600"
  ];
  return (
    <section className="py-20 bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-gold text-xs font-bold uppercase tracking-wider block mb-1">10.7K+ Followers</span>
            <h2 className="font-heading font-extrabold text-3xl text-cream">Stories from the road.</h2>
          </div>
          <a href="https://www.instagram.com/explorekey_holidays/" target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase text-gold">Follow @explorekey_holidays →</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((src, idx) => (
            <div key={idx} className="relative rounded-xl overflow-hidden aspect-square bg-forest">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${src}')` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
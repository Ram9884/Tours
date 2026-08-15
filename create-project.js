const fs = require('fs');
const path = require('path');

const files = {
  // PACKAGE CONFIGURATION
  'package.json': JSON.stringify({
    name: "explorekey-holidays",
    version: "0.1.0",
    private: true,
    scripts: {
      dev: "next dev",
      build: "next build",
      start: "next start",
      lint: "next lint"
    },
    dependencies: {
      clsx: "^2.1.1",
      "lucide-react": "^0.395.0",
      next: "^14.2.4",
      react: "^18.3.1",
      "react-dom": "^18.3.1",
      "tailwind-merge": "^2.3.0"
    },
    devDependencies: {
      "@types/node": "^20.14.9",
      "@types/react": "^18.3.3",
      "@types/react-dom": "^18.3.0",
      autoprefixer: "^10.4.19",
      postcss: "^8.4.38",
      tailwindcss: "^3.4.4",
      typescript: "^5.5.2"
    }
  }, null, 2),

  'tsconfig.json': JSON.stringify({
    compilerOptions: {
      lib: ["dom", "dom.iterable", "esnext"],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: "esnext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: "preserve",
      incremental: true,
      plugins: [{ name: "next" }],
      paths: { "@/*": ["./*"] }
    },
    include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
    exclude: ["node_modules"]
  }, null, 2),

  'postcss.config.mjs': `export default { plugins: { tailwindcss: {}, autoprefixer: {} } };`,

  'tailwind.config.ts': `import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#10261C", light: "#18382A", dark: "#0A1811" },
        charcoal: { DEFAULT: "#111315", light: "#1C1F22", subtle: "#2A2E33" },
        cream: { DEFAULT: "#F6F1E7", light: "#FAF7F2", dark: "#EAE2D2" },
        gold: { DEFAULT: "#F4C542", hover: "#E5B634", light: "#FDF4DB" },
        mutedGreen: { DEFAULT: "#667B6D", light: "#82998A", dark: "#4E5F54" }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"]
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } }
      },
      animation: { 'fade-in': 'fadeIn 0.25s ease-out forwards' }
    }
  },
  plugins: []
};
export default config;`,

  'lib/utils.ts': `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_PHONE = "918838795836";

export function createWhatsAppLink(message: string): string {
  return \`https://wa.me/\${WHATSAPP_PHONE}?text=\${encodeURIComponent(message.trim())}\`;
}

export function generateTripEnquiryMessage(params: {
  destination?: string;
  travelers?: string;
  duration?: string;
  style?: string;
  packageName?: string;
}): string {
  if (params.packageName) {
    return \`Hi Explorekey Holidays! I'm interested in the "\${params.packageName}" package (\${params.duration || "Standard"}). Please share the custom itinerary and quotation details.\`;
  }
  const dest = params.destination ? \` to \${params.destination}\` : "";
  const who = params.travelers ? \` for \${params.travelers.toLowerCase()}\` : "";
  const days = params.duration ? \` for \${params.duration}\` : "";
  const style = params.style ? \` (\${params.style} travel style)\` : "";
  return \`Hi Explorekey Holidays! I'm planning an escape\${dest}\${who}\${days}\${style}. Could you please share the available options and pricing?\`;
}`,

  'lib/data.ts': `export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDesc: string;
  heroImage: string;
  gallery: string[];
  idealDuration: string;
  bestTimeToVisit: string;
  highlights: string[];
  experiences: { title: string; desc: string; image: string }[];
  suggestedItinerary: { day: string; title: string; desc: string }[];
}

export interface PackageItem {
  id: string;
  slug: string;
  title: string;
  destination: string;
  duration: string;
  category: "Hills" | "Nature" | "Backwaters" | "Beaches" | "Romance";
  tags: string[];
  image: string;
  overview: string;
  highlights: string[];
  included: string[];
  itinerary: { day: string; title: string; desc: string }[];
}

export const DESTINATIONS: Destination[] = [
  {
    id: "munnar",
    slug: "munnar",
    name: "Munnar",
    tagline: "Tea plantations. Misty mornings. Mountain roads.",
    shortDesc: "Endless rolling tea estates wrapped in cool morning fog, winding mountain passes, and waterfalls tumbling down emerald slopes.",
    heroImage: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616388969587-8196f32388b4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "3 Days · 2 Nights",
    bestTimeToVisit: "September to May",
    highlights: ["Tea Gardens of Mattupetty", "Top Station Panorama", "Eravikulam Wilderness", "Attukal Waterfalls"],
    experiences: [
      { title: "Sunrise over the Tea Estates", desc: "Watch the mist lift above emerald valleys with fresh estate-brewed tea.", image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600" },
      { title: "Off-Road Kolukkumalai Safari", desc: "Ascend to one of the world's highest organic tea plantations in a 4x4 jeep.", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & Gap Road Drive", desc: "Check-in to resort, visit scenic viewpoints along Gap Road, and unwind." },
      { day: "Day 02", title: "Tea Plantations & Top Station", desc: "Guided plantation walk, visit Mattupetty Dam, Echo Point, and sunset at Top Station." },
      { day: "Day 03", title: "Waterfalls & Departure", desc: "Morning visit to Attukal Waterfalls and spice shopping before onward travel." }
    ]
  },
  {
    id: "kodaikanal",
    slug: "kodaikanal",
    name: "Kodaikanal",
    tagline: "Escape into the clouds and pine forests.",
    shortDesc: "The Princess of Hill Stations, known for star-shaped lakes, misty cliffs, silent pine woods, and cool mountain breezes.",
    heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "3 Days · 2 Nights",
    bestTimeToVisit: "Throughout the year",
    highlights: ["Pillar Rocks Mist Views", "Pine Forest Trails", "Coaker's Walk Valley Stroll", "Vattakanal Waterfalls"],
    experiences: [
      { title: "Vattakanal Cliff Hikes", desc: "Walk the scenic trail leading to Dolphin's Nose for sweeping valley views.", image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=600" },
      { title: "Rowing on Kodai Lake", desc: "Classic morning boating in the heart of the misty town.", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Ascent & Lake Walk", desc: "Scenic mountain drive, check-in, and leisurely stroll around Kodai Lake." },
      { day: "Day 02", title: "Pillar Rocks & Pines", desc: "Morning viewpoints, Pine forest exploration, and cafe stops." },
      { day: "Day 03", title: "Guna Caves & Return", desc: "Explore heritage viewpoints and shop for artisan chocolates." }
    ]
  },
  {
    id: "kerala",
    slug: "kerala",
    name: "Kerala Backwaters & Hills",
    tagline: "Backwaters, beaches, and tranquil waterways.",
    shortDesc: "Glide through the quiet canals of Alleppey, breathe in spice plantations, and experience God's Own Country in total comfort.",
    heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "4 Days · 3 Nights",
    bestTimeToVisit: "September to March",
    highlights: ["Alleppey Houseboat Stays", "Varkala Cliff Sunset", "Kumarakom Bird Sanctuary", "Traditional Kerala Meals"],
    experiences: [
      { title: "Private Houseboat Cruise", desc: "Float along emerald palms while authentic coastal delicacies are prepared onboard.", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & Alleppey Boarding", desc: "Transfer to Alleppey, check in to private houseboat, sunset cruise." },
      { day: "Day 02", title: "Kumarakom & Lake Resorts", desc: "Village canoe tours, coconut groves, and tranquil backwater stay." },
      { day: "Day 03", title: "Coastal Varkala", desc: "Relax on pristine white sand beaches and indulge in local seafood." },
      { day: "Day 04", title: "Kochi Walk & Departure", desc: "Fort Kochi colonial walk and airport/station transfer." }
    ]
  },
  {
    id: "ooty",
    slug: "ooty",
    name: "Ooty & Coonoor",
    tagline: "Cool air. Green valleys. Slow mornings.",
    shortDesc: "Colonial charm, Nilgiri mountain railway heritage, vast botanical gardens, and lush tea slopes of Coonoor.",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "3 Days · 2 Nights",
    bestTimeToVisit: "October to June",
    highlights: ["Nilgiri Toy Train Ride", "Doddabetta Peak", "Sim's Park Coonoor", "Avalanche Lake"],
    experiences: [
      { title: "Heritage Toy Train", desc: "Ride the historic UNESCO steam train through tunnels and breathtaking bridges.", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & Lake Stroll", desc: "Check-in, Ooty Lake boating, and Doddabetta Peak." },
      { day: "Day 02", title: "Coonoor Day Escape", desc: "Toy Train to Coonoor, tea factory tour, and Dolphin's Nose." },
      { day: "Day 03", title: "Gardens & Departure", desc: "Botanical gardens and chocolate shopping before departure." }
    ]
  },
  {
    id: "pondicherry",
    slug: "pondicherry",
    name: "Pondicherry",
    tagline: "Coastal streets. French cafes. Yellow villas.",
    shortDesc: "Cobblestone alleys lined with mustard yellow villas, serene beaches, artisan bakeries, and spiritual Auroville tranquility.",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop"],
    idealDuration: "2 Days · 1 Night",
    bestTimeToVisit: "October to March",
    highlights: ["White Town Heritage Walk", "Promenade Beachfront", "Auroville Matrimandir", "French Quarter Cafes"],
    experiences: [
      { title: "White Town Cycling", desc: "Glide past heritage French colonial architecture and oceanfront promenades.", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "French Colony & Promenade", desc: "Explore heritage quarters, cafes, and breezy sea promenade." },
      { day: "Day 02", title: "Auroville & Paradise Beach", desc: "Visit Auroville Matrimandir gardens and backwater beach." }
    ]
  },
  {
    id: "goa",
    slug: "goa",
    name: "Goa Coastline",
    tagline: "Sun, golden sands, and soulful coastal escapes.",
    shortDesc: "Beyond the parties: Portuguese heritage quarters, quiet South Goa bays, cliffside sunsets, and coastal gastronomy.",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop"],
    idealDuration: "4 Days · 3 Nights",
    bestTimeToVisit: "November to April",
    highlights: ["Palolem Beach Serenity", "Fontainhas Latin Quarter", "Dudhsagar Waterfall Trip", "Sunset Catamaran"],
    experiences: [
      { title: "South Goa Secret Bays", desc: "Discover tranquil coves like Cola and Butterfly beach free from the rush.", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & North Coast", desc: "Check-in to coastal stay, sunset drinks by Anjuna or Vagator." },
      { day: "Day 02", title: "Old Goa & Fontainhas", desc: "Explore Latin quarters, heritage cathedrals, and artisan eateries." },
      { day: "Day 03", title: "South Goa Relaxation", desc: "Pristine white sands of Palolem and Agonda." },
      { day: "Day 04", title: "Water Sports & Departure", desc: "Morning beach walk, local spice market, and flight connection." }
    ]
  }
];

export const PACKAGES: PackageItem[] = [
  {
    id: "munnar-escape",
    slug: "munnar-escape",
    title: "Munnar Misty Hills Escape",
    destination: "Munnar, Kerala",
    duration: "3 Days · 2 Nights",
    category: "Hills",
    tags: ["Misty Valleys", "Tea Gardens", "Scenic Drive"],
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1000&auto=format&fit=crop",
    overview: "A refreshing holiday through the lush hills and cool mist of Munnar. Perfect for couples, friends, and families seeking a calm hill-station break.",
    highlights: ["Mattupetty Dam & Eco Point", "Guided Tea Estate Stroll", "Attukal Waterfall Excursion", "Private Comfortable Cab"],
    included: ["Comfortable Hotel / Resort Stay", "Daily Breakfast", "Private Sightseeing Vehicle", "Driver Allowances & Tolls", "24/7 WhatsApp Assistance"],
    itinerary: [
      { day: "Day 01", title: "Scenic Ascent to Munnar", desc: "Pickup and drive through scenic ghat roads. Resort check-in and leisure evening." },
      { day: "Day 02", title: "Munnar Deep Sightseeing", desc: "Explore Eravikulam National Park, tea museum, and sunset at Top Station." },
      { day: "Day 03", title: "Spice Trails & Departure", desc: "Visit fragrant spice plantations, local market, and return drop-off." }
    ]
  },
  {
    id: "kodaikanal-mist",
    slug: "kodaikanal-mist",
    title: "Kodaikanal Cloud Haven",
    destination: "Kodaikanal, Tamil Nadu",
    duration: "3 Days · 2 Nights",
    category: "Hills",
    tags: ["Pine Forest", "Lake Boating", "Cliff Views"],
    image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=1000&auto=format&fit=crop",
    overview: "Walk beneath towering pine trees, gaze over mist-covered drop-offs, and enjoy the cozy atmosphere of Kodaikanal.",
    highlights: ["Pillar Rocks & Guna Caves", "Pine Forest Photo Walk", "Kodai Lake Boat Ride", "Coaker's Walk Valley Panorama"],
    included: ["Cozy Valley Resort Accommodation", "Daily Breakfast", "Dedicated Private Transport", "Sightseeing Coordination"],
    itinerary: [
      { day: "Day 01", title: "Welcome to Kodai Hills", desc: "Mountain climb, check-in, evening leisure walk along Kodai Lake." },
      { day: "Day 02", title: "Cliffs, Caves & Pines", desc: "Visit Pillar Rocks, Moir Point, and scenic Pine forest trail." },
      { day: "Day 03", title: "Vattakanal & Return", desc: "Explore Vattakanal falls, shop for artisan chocolates, and departure." }
    ]
  },
  {
    id: "kerala-backwaters",
    slug: "kerala-backwaters",
    title: "Kerala Backwaters & Coast",
    destination: "Alleppey & Kochi, Kerala",
    duration: "4 Days · 3 Nights",
    category: "Backwaters",
    tags: ["Houseboat", "Canal Cruise", "Seafood Delight"],
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop",
    overview: "Immerse yourself in the tranquility of Kerala's backwaters with private houseboat cruising, local village life, and coastal culture.",
    highlights: ["Alleppey Houseboat Stay", "Traditional Kerala Meals", "Fort Kochi Colonial Walk", "Vembanad Lake Breeze"],
    included: ["Houseboat + Premium Hotel Stay", "All Meals during Houseboat Stay", "Air-conditioned Private Vehicle", "Dedicated Local Driver"],
    itinerary: [
      { day: "Day 01", title: "Kochi & Alleppey Boarding", desc: "Pickup from Kochi, transfer to Alleppey, board traditional houseboat." },
      { day: "Day 02", title: "Backwater Serenity to Kumarakom", desc: "Cruising palm-fringed canals, resort check-in." },
      { day: "Day 03", title: "Marari Beach Relaxation", desc: "Spend a rejuvenating day at peaceful Marari beach." },
      { day: "Day 04", title: "Fort Kochi & Farewell", desc: "Explore heritage art cafes, Chinese nets, and station transfer." }
    ]
  },
  {
    id: "ooty-coonoor-retreat",
    slug: "ooty-coonoor-retreat",
    title: "Nilgiri Highlights: Ooty & Coonoor",
    destination: "Ooty, Tamil Nadu",
    duration: "3 Days · 2 Nights",
    category: "Hills",
    tags: ["Toy Train", "Tea Estates", "Valley Views"],
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop",
    overview: "Experience the timeless allure of the Blue Mountains, colonial estates, and the world-famous UNESCO toy train.",
    highlights: ["Heritage Toy Train Journey", "Sim's Park in Coonoor", "Tea Factory Experience", "Doddabetta Viewpoint"],
    included: ["Comfortable Hill Stay", "Breakfast Included", "Private Sightseeing Cab", "Personal WhatsApp Assistant"],
    itinerary: [
      { day: "Day 01", title: "Ascent via Nilgiri Ghats", desc: "Arrival, scenic tea plantation stops, Ooty Lake boating." },
      { day: "Day 02", title: "Coonoor Heritage Tour", desc: "Toy train ride to Coonoor, Dolphin's Nose, tea tasting." },
      { day: "Day 03", title: "Gardens & Departure", desc: "Botanical gardens, chocolate shopping, and departure." }
    ]
  }
];`,

  // 1) NAVBAR (WITH HOME FIRST)
  'components/Navbar.tsx': `"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Compass, MessageCircle, Menu, X } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Destinations", href: "/destinations" },
    { name: "Packages", href: "/packages" },
    { name: "Experiences", href: "/#experiences" },
    { name: "Why Us", href: "/#why-us" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className={\`fixed top-0 left-0 right-0 z-50 transition-all duration-300 \${scrolled ? "bg-forest/95 backdrop-blur-md py-3 shadow-lg border-b border-forest-light/30" : "bg-gradient-to-b from-forest/90 via-forest/50 to-transparent py-5"}\`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5" prefetch={true}>
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-forest transition-transform duration-300 group-hover:rotate-45">
            <Compass className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg tracking-tight text-cream leading-tight">EXPLOREKEY</span>
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-gold leading-none">HOLIDAYS</span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.name} href={link.href} prefetch={true} className={\`text-sm font-medium transition-colors tracking-wide \${isActive ? "text-gold font-bold" : "text-cream/90 hover:text-gold"}\`}>
                {link.name}
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="https://www.instagram.com/explorekey_holidays/" target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-gold transition-colors p-2 rounded-full hover:bg-forest-light/40 flex items-center gap-1.5 text-xs font-medium">
            <Instagram className="w-4 h-4 text-gold" />
            <span>10.7K+</span>
          </a>
          <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a custom vacation.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-forest font-heading font-bold text-xs tracking-wider uppercase hover:bg-gold-hover transition-all">
            <MessageCircle className="w-3.5 h-3.5 fill-forest" />
            <span>Plan My Trip</span>
          </a>
        </div>
        <div className="flex md:hidden items-center gap-2">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-cream hover:text-gold">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-forest border-b border-forest-light px-5 pt-3 pb-6 space-y-4 animate-fade-in">
          <div className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setMobileOpen(false)} prefetch={true} className="text-base font-medium text-cream hover:text-gold py-1.5 border-b border-forest-light/30">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}`,

  // 2) DESTINATION SHOWCASE (WITH HIGH-RES IMAGES & FAST INTERACTION)
  'components/DestinationShowcase.tsx': `"use client";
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
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: \`url('\${dest.heroImage}')\` }} />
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
                  <Link href={\`/destinations/\${dest.slug}\`} prefetch={true} className="text-xs font-bold uppercase text-gold hover:text-cream flex items-center gap-1">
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
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: \`url('\${selectedDest.heroImage}')\` }} />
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
}`,

  'app/destinations/page.tsx': `import React from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/lib/data";
import { ArrowUpRight, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "All Destinations | Explorekey Holidays",
  description: "Curated holidays in Munnar, Kodaikanal, Kerala, Ooty, Pondicherry and Goa."
};

export default function DestinationsPage() {
  return (
    <div className="pt-28 pb-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-mutedGreen text-xs font-bold uppercase tracking-[0.2em] block mb-2">Explore South India</span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-forest tracking-tight">Curated Destinations</h1>
          <p className="mt-3 text-base text-charcoal/70">From misty tea valleys and cool pine forests to tranquil emerald backwaters. Select any destination for full itinerary plans.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="bg-white rounded-2xl overflow-hidden border border-cream-dark shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: \`url('\${dest.heroImage}')\` }} />
                  <div className="absolute top-3 right-3 bg-forest-dark/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-gold">
                    {dest.idealDuration}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-heading font-bold text-2xl text-forest group-hover:text-gold-hover transition-colors">{dest.name}</h2>
                  <p className="mt-2 text-xs sm:text-sm text-charcoal/70 leading-relaxed">{dest.shortDesc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dest.highlights.slice(0, 3).map((hl, i) => (
                      <span key={i} className="text-[11px] bg-cream px-2.5 py-1 rounded-md text-charcoal font-medium">{hl}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link href={\`/destinations/\${dest.slug}\`} prefetch={true} className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-forest text-gold hover:bg-forest-light font-heading font-bold text-xs uppercase tracking-wider transition-all">
                  <span>Explore {dest.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,

  'app/destinations/[slug]/page.tsx': `import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { DESTINATIONS } from "@/lib/data";
import { createWhatsAppLink, generateTripEnquiryMessage } from "@/lib/utils";
import { Clock, Calendar, Check, MessageCircle, ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export default function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const dest = DESTINATIONS.find((d) => d.slug === params.slug);
  if (!dest) notFound();

  const whatsappUrl = createWhatsAppLink(generateTripEnquiryMessage({ destination: dest.name, duration: dest.idealDuration }));

  return (
    <div className="bg-cream min-h-screen pb-24">
      <section className="relative h-[65vh] min-h-[440px] flex items-end justify-start bg-forest">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: \`url('\${dest.heroImage}')\` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full text-cream">
          <Link href="/destinations" prefetch={true} className="inline-flex items-center gap-1.5 text-xs text-gold hover:text-cream font-bold uppercase tracking-wider mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span>All Destinations</span>
          </Link>
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-cream tracking-tight">{dest.name}</h1>
          <p className="mt-2 text-base sm:text-xl text-cream/90 max-w-2xl font-light">{dest.tagline}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white p-8 rounded-2xl border border-cream-dark shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-forest mb-4">About {dest.name}</h2>
              <p className="text-sm text-charcoal/80 leading-relaxed mb-6">{dest.shortDesc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.gallery.map((img, idx) => (
                  <div key={idx} className="relative h-48 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: \`url('\${img}')\` }} />
                  </div>
                ))}
              </div>
            </section>
            
            <section className="bg-white p-8 rounded-2xl border border-cream-dark shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-forest mb-4">Suggested Day-by-Day Itinerary</h2>
              <div className="space-y-4">
                {dest.suggestedItinerary.map((day, idx) => (
                  <div key={idx} className="border-l-2 border-gold pl-4 py-1">
                    <span className="font-heading font-bold text-sm text-forest block">{day.day}: {day.title}</span>
                    <span className="text-xs text-charcoal/70">{day.desc}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-forest text-cream p-8 rounded-2xl border border-gold/30 shadow-xl space-y-6">
              <h3 className="font-heading font-bold text-2xl">Plan your {dest.name} Escape</h3>
              <p className="text-xs text-cream/70">Customized vehicle pickup, scenic accommodations, and activity pacing to your exact needs.</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase hover:bg-gold-hover transition-all">
                <MessageCircle className="w-4 h-4 fill-forest" />
                <span>Get WhatsApp Quotation</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}`,

  'app/globals.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-tap-highlight-color: transparent;
  }
  body {
    background-color: #F6F1E7;
    color: #111315;
    overflow-x: hidden;
  }
  ::-webkit-scrollbar { width: 7px; }
  ::-webkit-scrollbar-track { background: #10261C; }
  ::-webkit-scrollbar-thumb { background: #667B6D; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #F4C542; }
}`,

  'app/layout.tsx': `import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PreviewBadge from "@/components/PreviewBadge";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Explorekey Holidays | Curated Holiday Experiences",
  description: "Discover memorable holidays across Munnar, Kodaikanal, and Kerala with Explorekey Holidays. Direct WhatsApp planning & custom quotes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${outfit.variable} \${inter.variable} scroll-smooth\`}>
      <body className="bg-cream text-charcoal font-sans antialiased selection:bg-gold selection:text-forest">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <PreviewBadge />
      </body>
    </html>
  );
}`,

  'app/page.tsx': `import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import TripFinder from "@/components/TripFinder";
import DestinationShowcase from "@/components/DestinationShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import PackageShowcase from "@/components/PackageShowcase";
import WhyExplorekey from "@/components/WhyExplorekey";
import HowItWorks from "@/components/HowItWorks";
import TravelStories from "@/components/TravelStories";
import WhatsAppConversion from "@/components/WhatsAppConversion";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <TripFinder />
      <DestinationShowcase />
      <ExperienceSection />
      <PackageShowcase />
      <WhyExplorekey />
      <HowItWorks />
      <TravelStories />
      <WhatsAppConversion />
      <FinalCTA />
    </>
  );
}`,

  'components/Hero.tsx': `"use client";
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
}`,

  'components/TrustStrip.tsx': `import React from "react";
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
}`,

  'components/TripFinder.tsx': `"use client";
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
                      <button key={d} onClick={() => setSelectedDestination(d)} className={\`p-4 text-left rounded-xl border text-sm font-medium \${selectedDestination === d ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}\`}>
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
                      <button key={t} onClick={() => setSelectedTraveler(t)} className={\`p-4 text-left rounded-xl border text-sm font-medium \${selectedTraveler === t ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}\`}>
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
                      <button key={dur} onClick={() => setSelectedDuration(dur)} className={\`p-4 text-left rounded-xl border text-sm font-medium \${selectedDuration === dur ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}\`}>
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
                      <button key={s} onClick={() => setSelectedStyle(s)} className={\`p-4 text-left rounded-xl border text-sm font-medium \${selectedStyle === s ? "border-forest bg-forest text-cream" : "border-cream-dark bg-cream-light"}\`}>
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
}`,

  'components/ExperienceSection.tsx': `import React from "react";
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
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: \`url('\${e.img}')\` }} />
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
}`,

  'components/PackageShowcase.tsx': `import React from "react";
import Link from "next/link";
import { PACKAGES } from "@/lib/data";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink, generateTripEnquiryMessage } from "@/lib/utils";

export default function PackageShowcase() {
  return (
    <section id="packages" className="py-24 bg-cream-light border-y border-cream-dark">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-heading font-extrabold text-3xl text-forest mb-12">Trips worth taking.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden border border-cream-dark p-5 flex flex-col justify-between">
              <div>
                <div className="relative h-44 rounded-xl overflow-hidden mb-4">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: \`url('\${pkg.image}')\` }} />
                </div>
                <span className="text-[11px] font-bold text-mutedGreen uppercase">{pkg.destination}</span>
                <h3 className="font-heading font-bold text-lg text-forest mt-1">{pkg.title}</h3>
                <span className="text-xs text-charcoal/60 block mt-1">{pkg.duration}</span>
              </div>
              <div className="mt-6">
                <a href={createWhatsAppLink(generateTripEnquiryMessage({ packageName: pkg.title, duration: pkg.duration }))} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-forest text-gold font-bold text-xs uppercase">
                  <MessageCircle className="w-4 h-4 fill-gold" />
                  <span>Get Custom Quote</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}`,

  'components/WhyExplorekey.tsx': `import React from "react";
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
}`,

  'components/HowItWorks.tsx': `import React from "react";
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
}`,

  'components/TravelStories.tsx': `import React from "react";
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
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: \`url('\${src}')\` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}`,

  'components/WhatsAppConversion.tsx': `import React from "react";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function WhatsAppConversion() {
  return (
    <section className="py-20 bg-forest-dark text-cream">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-cream mb-4">Already know where you want to go?</h2>
        <p className="text-sm text-cream/80 max-w-xl mx-auto mb-8">Tell us your destination and dates. We'll share a complete itinerary and quotation on WhatsApp.</p>
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a holiday.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase hover:bg-gold-hover transition-all">
          <MessageCircle className="w-4 h-4 fill-forest" />
          <span>Plan My Holiday on WhatsApp (+91 88387 95836)</span>
        </a>
      </div>
    </section>
  );
}`,

  'components/FinalCTA.tsx': `import React from "react";
import Link from "next/link";
import { createWhatsAppLink } from "@/lib/utils";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-forest text-center text-cream">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-cream mb-4">Your next holiday is closer than you think.</h2>
        <p className="text-sm text-cream/80 mb-8">One message is all it takes to start planning your escape.</p>
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'm ready to plan my trip.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase">
          <span>Plan My Holiday →</span>
        </a>
      </div>
    </section>
  );
}`,

  'components/Footer.tsx': `import React from "react";
export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-12 border-t border-charcoal-light text-xs text-cream/60">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <span className="font-bold text-cream block text-sm">EXPLOREKEY HOLIDAYS</span>
          <span>Pennadam, Tamil Nadu, India · +91 88387 95836</span>
        </div>
        <div className="text-gold font-bold">The Journey Starts Here</div>
      </div>
    </footer>
  );
}`,

  'components/FloatingWhatsApp.tsx': `"use client";
import React from "react";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/utils";

export default function FloatingWhatsApp() {
  return (
    <>
      <div className="hidden sm:block fixed bottom-6 right-6 z-40">
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 rounded-full bg-forest text-cream border border-gold/40 shadow-2xl">
          <MessageCircle className="w-4 h-4 text-gold fill-gold" />
          <span className="text-xs font-bold">Plan on WhatsApp</span>
        </a>
      </div>
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-forest p-3 border-t border-forest-light">
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gold text-forest font-bold text-xs uppercase">
          <MessageCircle className="w-4 h-4 fill-forest" />
          <span>Plan My Trip on WhatsApp</span>
        </a>
      </div>
    </>
  );
}`,

  'components/PreviewBadge.tsx': `import React from "react";
export default function PreviewBadge() {
  return (
    <div className="fixed bottom-2 left-3 z-30 opacity-60 hidden sm:block">
      <div className="bg-charcoal text-cream/80 text-[10px] font-mono px-2.5 py-1 rounded-full border border-gold/30">
        PREVIEW • Explorekey Holidays
      </div>
    </div>
  );
}`,

  'app/packages/page.tsx': `import React from "react";
import PackageShowcase from "@/components/PackageShowcase";
export default function PackagesPage() { return <div className="pt-16"><PackageShowcase /></div>; }`,

  'app/contact/page.tsx': `"use client";
import React from "react";
import { createWhatsAppLink } from "@/lib/utils";

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h1 className="font-heading font-extrabold text-4xl text-forest mb-4">Contact Explorekey Holidays</h1>
        <p className="text-sm text-charcoal/80 mb-6">Located in Pennadam, Tamil Nadu · Direct WhatsApp: +91 88387 95836</p>
        <a href={createWhatsAppLink("Hi Explorekey Holidays! I'd like to plan an escape.")} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 rounded-full bg-gold text-forest font-bold text-xs uppercase">
          Open WhatsApp Chat
        </a>
      </div>
    </div>
  );
}`
};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(process.cwd(), filepath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
  console.log('✓ Created:', filepath);
});

console.log('\n Updated project files generated successfully!');
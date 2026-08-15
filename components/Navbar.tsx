"use client";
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
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-forest/95 backdrop-blur-md py-3 shadow-lg border-b border-forest-light/30" : "bg-gradient-to-b from-forest/90 via-forest/50 to-transparent py-5"}`}>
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
              <Link key={link.name} href={link.href} prefetch={true} className={`text-sm font-medium transition-colors tracking-wide ${isActive ? "text-gold font-bold" : "text-cream/90 hover:text-gold"}`}>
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
}
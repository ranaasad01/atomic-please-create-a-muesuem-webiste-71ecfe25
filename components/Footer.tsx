"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Globe as Facebook, MessageCircle as Twitter, Briefcase as Linkedin, Camera as Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="text-[#c9a84c] font-serif text-2xl font-bold tracking-wide block">
                MERIDIAN
              </span>
              <span className="text-white/60 text-xs tracking-[0.2em] uppercase">
                Museum of Art &amp; Culture
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Inspiring curiosity, fostering understanding, and celebrating the breadth of human creativity since 1887.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#c9a84c] hover:border-[#c9a84c] transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#c9a84c] hover:border-[#c9a84c] transition-colors">
                <Twitter size={16} />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#c9a84c] hover:border-[#c9a84c] transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#c9a84c] hover:border-[#c9a84c] transition-colors">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg font-semibold mb-5">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/exhibitions", label: "Exhibitions" },
                { href: "/collections", label: "Collections" },
                { href: "/events", label: "Events & Programs" },
                { href: "/visit", label: "Plan Your Visit" },
                { href: "/about", label: "About the Museum" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-[#c9a84c] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Info */}
          <div>
            <h4 className="text-white font-serif text-lg font-semibold mb-5">Visit</h4>
            <ul className="space-y-3">
              <li className="text-white/60 text-sm">
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1">Hours</span>
                Tue–Thu: 10am–6pm<br />
                Fri: 10am–9pm<br />
                Sat: 9am–8pm<br />
                Sun: 10am–6pm<br />
                <span className="text-red-400/80">Mon: Closed</span>
              </li>
              <li className="text-white/60 text-sm">
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1">Admission</span>
                Adults from $22 · Members Free
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif text-lg font-semibold mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#c9a84c] mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">
                  12 Museum Boulevard<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#c9a84c] shrink-0" />
                <a href="tel:+12125550100" className="text-white/60 text-sm hover:text-[#c9a84c] transition-colors">
                  +1 (212) 555-0100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#c9a84c] shrink-0" />
                <a href="mailto:info@meridianmuseum.org" className="text-white/60 text-sm hover:text-[#c9a84c] transition-colors">
                  info@meridianmuseum.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Meridian Museum of Art &amp; Culture. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 text-xs hover:text-white/60 transition-colors">Terms of Use</a>
            <a href="#" className="text-white/40 text-xs hover:text-white/60 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

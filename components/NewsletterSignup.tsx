"use client";

import { useState } from "react";
import { Mail, Check } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-[#f5f0e8] py-20 border-t border-[#1a1a2e]/10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-12 h-12 bg-[#c9a84c]/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail size={22} className="text-[#c9a84c]" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-4">
          Stay in the Loop
        </h2>
        <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-8">
          Subscribe to our newsletter for the latest exhibition openings, exclusive member events, curator insights, and special offers delivered straight to your inbox.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 bg-[#c9a84c]/20 border border-[#c9a84c]/40 rounded-sm px-6 py-4">
            <Check size={20} className="text-[#c9a84c]" />
            <p className="text-[#1a1a2e] font-medium">
              Thank you for subscribing! Welcome to the Meridian community.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-4 py-3 border border-[#1a1a2e]/20 bg-white text-[#1a1a2e] placeholder-[#1a1a2e]/40 text-sm focus:outline-none focus:border-[#c9a84c] rounded-sm"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#1a1a2e] text-white text-sm font-semibold tracking-wide hover:bg-[#c9a84c] hover:text-[#1a1a2e] transition-colors rounded-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="text-[#1a1a2e]/40 text-xs mt-4">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}

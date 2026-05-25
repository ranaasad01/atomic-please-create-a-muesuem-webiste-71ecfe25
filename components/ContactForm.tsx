"use client";

import { useState } from "react";
import { Check } from 'lucide-react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    enquiry: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-sm p-10 shadow-sm text-center">
        <div className="w-16 h-16 bg-[#c9a84c]/20 rounded-full flex items-center justify-center mx-auto mb-5">
          <Check size={28} className="text-[#c9a84c]" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#1a1a2e] mb-3">Message Sent!</h3>
        <p className="text-[#1a1a2e]/60 text-base leading-relaxed">
          Thank you for getting in touch. A member of our team will respond to your enquiry within 2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-sm p-8 shadow-sm space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[#1a1a2e]/60 mb-2">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full px-4 py-3 border border-[#1a1a2e]/20 bg-[#f5f0e8] text-[#1a1a2e] placeholder-[#1a1a2e]/30 text-sm focus:outline-none focus:border-[#c9a84c] rounded-sm"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#1a1a2e]/60 mb-2">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="w-full px-4 py-3 border border-[#1a1a2e]/20 bg-[#f5f0e8] text-[#1a1a2e] placeholder-[#1a1a2e]/30 text-sm focus:outline-none focus:border-[#c9a84c] rounded-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry" className="block text-xs font-semibold uppercase tracking-wider text-[#1a1a2e]/60 mb-2">
          Enquiry Type *
        </label>
        <select
          id="enquiry"
          name="enquiry"
          required
          value={form.enquiry}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-[#1a1a2e]/20 bg-[#f5f0e8] text-[#1a1a2e] text-sm focus:outline-none focus:border-[#c9a84c] rounded-sm"
        >
          <option value="">Select an enquiry type</option>
          <option value="general">General Enquiry</option>
          <option value="tickets">Tickets &amp; Admission</option>
          <option value="group">Group Visits</option>
          <option value="education">Education &amp; Schools</option>
          <option value="events">Private Events</option>
          <option value="membership">Membership</option>
          <option value="press">Press &amp; Media</option>
          <option value="donation">Donations &amp; Giving</option>
        </select>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-[#1a1a2e]/60 mb-2">
          Subject *
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          value={form.subject}
          onChange={handleChange}
          placeholder="Brief subject of your message"
          className="w-full px-4 py-3 border border-[#1a1a2e]/20 bg-[#f5f0e8] text-[#1a1a2e] placeholder-[#1a1a2e]/30 text-sm focus:outline-none focus:border-[#c9a84c] rounded-sm"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#1a1a2e]/60 mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Please describe your enquiry in detail..."
          className="w-full px-4 py-3 border border-[#1a1a2e]/20 bg-[#f5f0e8] text-[#1a1a2e] placeholder-[#1a1a2e]/30 text-sm focus:outline-none focus:border-[#c9a84c] rounded-sm resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-[#1a1a2e] text-white font-semibold text-sm tracking-wide hover:bg-[#c9a84c] hover:text-[#1a1a2e] transition-colors rounded-sm"
      >
        Send Message
      </button>

      <p className="text-[#1a1a2e]/40 text-xs text-center">
        We aim to respond to all enquiries within 2 business days.
      </p>
    </form>
  );
}

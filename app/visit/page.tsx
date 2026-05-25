import Link from "next/link";
import { Clock, MapPin, Phone, Mail, Accessibility, Car, Train, Info } from 'lucide-react';
import { admissionPrices, openingHours } from "@/lib/data";

export const metadata = {
  title: "Visit | Meridian Museum",
  description: "Plan your visit to the Meridian Museum — hours, admission, directions, and accessibility information.",
};

export default function VisitPage() {
  return (
    <>
      <section className="bg-[#1a1a2e] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Meridian Museum
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-6">
            Plan Your Visit
          </h1>
          <div className="w-16 h-0.5 bg-[#c9a84c] mb-6" />
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Everything you need to know before you arrive — from opening hours and admission prices to directions and accessibility. We look forward to welcoming you.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Hours */}
              <div className="bg-white rounded-sm p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#c9a84c]/20 rounded-full flex items-center justify-center">
                    <Clock size={20} className="text-[#c9a84c]" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#1a1a2e]">Opening Hours</h2>
                </div>
                <div className="space-y-3">
                  {openingHours.map((item) => (
                    <div key={item.day} className="flex justify-between items-center py-2 border-b border-[#1a1a2e]/5 last:border-0">
                      <span className="text-[#1a1a2e]/70 text-sm font-medium">{item.day}</span>
                      <span className={item.hours === "Closed" ? "text-red-500 text-sm font-semibold" : "text-[#1a1a2e] text-sm font-semibold"}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-sm">
                  <p className="text-[#1a1a2e]/70 text-sm flex items-start gap-2">
                    <Info size={16} className="text-[#c9a84c] shrink-0 mt-0.5" />
                    Last entry is 45 minutes before closing. The museum may close early on public holidays — check our website for updates.
                  </p>
                </div>
              </div>

              {/* Admission */}
              <div className="bg-white rounded-sm p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#c9a84c]/20 rounded-full flex items-center justify-center">
                    <Info size={20} className="text-[#c9a84c]" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#1a1a2e]">Admission Prices</h2>
                </div>
                <div className="space-y-3 mb-6">
                  {admissionPrices.map((item) => (
                    <div key={item.category} className="flex justify-between items-center py-2 border-b border-[#1a1a2e]/5 last:border-0">
                      <span className="text-[#1a1a2e]/70 text-sm">{item.category}</span>
                      <span className="text-[#1a1a2e] text-sm font-bold">{item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link
                    href="#"
                    className="block text-center py-3.5 bg-[#c9a84c] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#e8c96a] transition-colors rounded-sm"
                  >
                    Buy Tickets Online
                  </Link>
                  <Link
                    href="#"
                    className="block text-center py-3.5 border-2 border-[#1a1a2e] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#1a1a2e] hover:text-white transition-colors rounded-sm"
                  >
                    Become a Member
                  </Link>
                </div>
              </div>

              {/* Getting Here */}
              <div className="bg-white rounded-sm p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#c9a84c]/20 rounded-full flex items-center justify-center">
                    <MapPin size={20} className="text-[#c9a84c]" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#1a1a2e]">Getting Here</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div className="flex gap-3">
                    <Train size={20} className="text-[#c9a84c] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-[#1a1a2e] text-sm mb-1">By Subway</h4>
                      <p className="text-[#1a1a2e]/60 text-sm leading-relaxed">
                        Take the A, C, or E train to 34th Street–Penn Station. The museum is a 5-minute walk north on 8th Avenue.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Car size={20} className="text-[#c9a84c] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-[#1a1a2e] text-sm mb-1">By Car</h4>
                      <p className="text-[#1a1a2e]/60 text-sm leading-relaxed">
                        Parking is available at the Museum Garage on 11th Avenue. Discounted validation available at the admissions desk.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-sm overflow-hidden border border-[#1a1a2e]/10">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648718453!2d-73.99656548459418!3d40.75022794268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Meridian Museum Location"
                  />
                </div>
                <p className="text-[#1a1a2e]/50 text-xs mt-3 flex items-center gap-1">
                  <MapPin size={12} /> 12 Museum Boulevard, New York, NY 10001
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-[#1a1a2e] rounded-sm p-6 text-white">
                <h3 className="font-serif text-xl font-bold mb-4">Contact Us</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone size={16} className="text-[#c9a84c] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">Phone</p>
                      <a href="tel:+12125550100" className="text-white text-sm hover:text-[#c9a84c] transition-colors">
                        +1 (212) 555-0100
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={16} className="text-[#c9a84c] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">Email</p>
                      <a href="mailto:info@meridianmuseum.org" className="text-white text-sm hover:text-[#c9a84c] transition-colors">
                        info@meridianmuseum.org
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={16} className="text-[#c9a84c] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">Address</p>
                      <p className="text-white text-sm">
                        12 Museum Boulevard<br />New York, NY 10001
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-sm p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Accessibility size={20} className="text-[#c9a84c]" />
                  <h3 className="font-serif text-xl font-bold text-[#1a1a2e]">Accessibility</h3>
                </div>
                <ul className="space-y-2.5">
                  {[
                    "Wheelchair accessible entrances",
                    "Elevators to all floors",
                    "Audio guides available",
                    "Large-print gallery guides",
                    "Tactile tours by appointment",
                    "Hearing loop in auditorium",
                    "Accessible restrooms on all floors",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#1a1a2e]/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-sm p-6 shadow-sm">
                <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-4">Museum Amenities</h3>
                <ul className="space-y-2.5">
                  {[
                    "The Meridian Restaurant (Tue–Sun)",
                    "Museum Shop (ground floor)",
                    "Free coat & bag check",
                    "Free Wi-Fi throughout",
                    "Guided audio tours ($5)",
                    "Photography permitted (no flash)",
                    "Stroller-friendly galleries",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#1a1a2e]/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1a1a2e] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Visit?
          </h2>
          <p className="text-white/60 text-base mb-8">
            Book your tickets online to guarantee entry and skip the queue. Members enjoy free unlimited access every day we are open.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#"
              className="px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#e8c96a] transition-colors rounded-sm"
            >
              Buy Tickets Online
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-white/30 text-white font-medium text-sm tracking-wide hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors rounded-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

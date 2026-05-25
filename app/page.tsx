import Link from "next/link";
import { ArrowRight, Clock, MapPin, Star, Calendar } from 'lucide-react';
import { featuredExhibits, events } from "@/lib/data";
import NewsletterSignup from "@/components/NewsletterSignup";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://c8.alamy.com/comp/3DDJEWF/the-big-hall-inside-the-archaeological-museum-called-the-meridian-room-in-naples-italy-3DDJEWF.jpg"
            alt="Meridian Museum Grand Hall"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/80 via-[#1a1a2e]/60 to-[#1a1a2e]/90" />
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20">
          <p className="text-[#c9a84c] text-xs sm:text-sm tracking-[0.3em] uppercase font-medium mb-6">
            Est. 1887 · New York City
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-tight mb-6">
            Where History<br />
            <em className="text-[#c9a84c] not-italic">Comes Alive</em>
          </h1>
          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Explore over 12,000 works spanning five millennia of human creativity at the Meridian Museum of Art &amp; Culture — one of the world&apos;s great cultural institutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/visit"
              className="px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#e8c96a] transition-colors rounded-sm"
            >
              Buy Tickets
            </Link>
            <Link
              href="/exhibitions"
              className="px-8 py-4 border border-white/40 text-white font-medium text-sm tracking-wide hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors rounded-sm"
            >
              Explore Exhibitions
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm px-5 py-4 flex items-center gap-3">
                <Clock size={20} className="text-[#c9a84c] shrink-0" />
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider">Today</p>
                  <p className="text-white text-sm font-medium">Open 10am – 6pm</p>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm px-5 py-4 flex items-center gap-3">
                <MapPin size={20} className="text-[#c9a84c] shrink-0" />
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider">Location</p>
                  <p className="text-white text-sm font-medium">12 Museum Blvd, New York</p>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm px-5 py-4 flex items-center gap-3">
                <Star size={20} className="text-[#c9a84c] shrink-0" />
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider">Admission</p>
                  <p className="text-white text-sm font-medium">Adults from $22</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EXHIBITIONS */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-3">
              Now Showing
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#1a1a2e] mb-4">
              Featured Exhibitions
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredExhibits.map((exhibit) => (
              <div key={exhibit.id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden h-56">
                  <img
                    src={exhibit.image}
                    alt={exhibit.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#c9a84c] text-[#1a1a2e] text-xs font-semibold px-3 py-1 tracking-wide uppercase">
                      {exhibit.badge}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[#c9a84c] text-xs tracking-widest uppercase font-medium mb-2">
                    {exhibit.subtitle}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-3 leading-snug">
                    {exhibit.title}
                  </h3>
                  <p className="text-[#1a1a2e]/60 text-sm leading-relaxed mb-4 line-clamp-3">
                    {exhibit.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#1a1a2e]/50 text-xs font-medium">{exhibit.dates}</span>
                    <Link
                      href="/exhibitions"
                      className="text-[#c9a84c] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Learn More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/exhibitions"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#1a1a2e] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#1a1a2e] hover:text-white transition-colors rounded-sm"
            >
              View All Exhibitions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="bg-[#1a1a2e] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "12,000+", label: "Works in Collection" },
              { number: "137", label: "Years of History" },
              { number: "500K+", label: "Annual Visitors" },
              { number: "8", label: "Permanent Galleries" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl sm:text-5xl font-bold text-[#c9a84c] mb-2">
                  {stat.number}
                </p>
                <p className="text-white/60 text-sm tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
            <div>
              <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-3">
                What&apos;s On
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#1a1a2e]">
                Upcoming Events
              </h2>
              <div className="w-16 h-0.5 bg-[#c9a84c] mt-4" />
            </div>
            <Link
              href="/events"
              className="text-[#c9a84c] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all shrink-0"
            >
              All Events <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.filter((e) => e.featured).map((event) => (
              <div key={event.id} className="group flex gap-5 p-6 border border-[#1a1a2e]/10 hover:border-[#c9a84c] hover:shadow-md transition-all rounded-sm bg-[#f5f0e8]/50">
                <div className="shrink-0 w-16 text-center">
                  <div className="bg-[#1a1a2e] text-white rounded-sm px-2 py-1 mb-1">
                    <p className="text-[#c9a84c] text-xs font-bold uppercase tracking-wider">
                      {event.date.split(" ")[0]}
                    </p>
                  </div>
                  <p className="font-serif text-3xl font-bold text-[#1a1a2e] leading-none">
                    {event.date.split(" ")[1]?.replace(",", "")}
                  </p>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block bg-[#c9a84c]/20 text-[#c9a84c] text-xs font-semibold px-2 py-0.5 rounded-sm mb-2 uppercase tracking-wide">
                    {event.type}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#1a1a2e] mb-1 leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-[#1a1a2e]/50 text-xs mb-2 flex items-center gap-1">
                    <Calendar size={12} /> {event.time} · {event.location}
                  </p>
                  <p className="text-[#1a1a2e]/60 text-sm leading-relaxed line-clamp-2">
                    {event.description}
                  </p>
                  <p className="text-[#c9a84c] text-xs font-semibold mt-2">{event.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT CTA */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.squarespace-cdn.com/content/v1/688281ba3eef98079f6ddc0e/1d4b168e-57d6-4209-9bdb-d0264c07fefc/MMA-Traditional-View.jpg"
            alt="Meridian Museum exterior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1a1a2e]/75" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center px-4 sm:px-6">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Plan Your Visit
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-6">
            Experience Art &amp; Culture in Person
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-10">
            From guided tours to family workshops, there&apos;s always something extraordinary happening at Meridian. Book your tickets today and make memories that last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/visit"
              className="px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#e8c96a] transition-colors rounded-sm"
            >
              Get Tickets
            </Link>
            <Link
              href="/visit"
              className="px-8 py-4 border border-white/40 text-white font-medium text-sm tracking-wide hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors rounded-sm"
            >
              Visitor Information
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterSignup />
    </>
  );
}

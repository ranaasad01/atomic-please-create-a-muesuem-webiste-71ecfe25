import Link from "next/link";
import { ArrowRight, Calendar } from 'lucide-react';
import { allExhibitions } from "@/lib/data";

export const metadata = {
  title: "Exhibitions | Meridian Museum",
  description: "Discover current and upcoming exhibitions at the Meridian Museum of Art & Culture.",
};

export default function ExhibitionsPage() {
  const current = allExhibitions.filter((e) => e.type === "Temporary");
  const permanent = allExhibitions.filter((e) => e.type === "Permanent");

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1a1a2e] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Meridian Museum
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-6">
            Exhibitions
          </h1>
          <div className="w-16 h-0.5 bg-[#c9a84c] mb-6" />
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            From ancient civilizations to contemporary masters, our exhibitions bring together extraordinary works from around the world. Each show is a journey — into history, beauty, and the enduring power of human expression.
          </p>
        </div>
      </section>

      {/* Current & Upcoming */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-2">
              Current &amp; Upcoming
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {current.map((exhibit) => (
              <div key={exhibit.id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="relative overflow-hidden h-64">
                  <img
                    src={exhibit.image}
                    alt={exhibit.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#c9a84c] text-[#1a1a2e] text-xs font-bold px-3 py-1 tracking-wide uppercase">
                      {exhibit.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white/80 text-xs flex items-center gap-1.5">
                      <Calendar size={12} /> {exhibit.dates}
                    </p>
                  </div>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <p className="text-[#c9a84c] text-xs tracking-widest uppercase font-medium mb-2">
                    {exhibit.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-[#1a1a2e] mb-3 leading-snug">
                    {exhibit.title}
                  </h3>
                  <p className="text-[#1a1a2e]/60 text-sm leading-relaxed flex-1 mb-5">
                    {exhibit.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#1a1a2e]/10">
                    <span className="inline-block bg-[#1a1a2e]/5 text-[#1a1a2e]/60 text-xs px-3 py-1 rounded-sm uppercase tracking-wide">
                      {exhibit.type}
                    </span>
                    <Link
                      href="/visit"
                      className="text-[#c9a84c] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Book Tickets <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Permanent Exhibitions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-2">
              Permanent Galleries
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] mt-3" />
            <p className="text-[#1a1a2e]/60 text-base mt-4 max-w-xl">
              Our permanent galleries are always on view, offering an enduring encounter with the greatest works in our collection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {permanent.map((exhibit) => (
              <div key={exhibit.id} className="group flex gap-6 p-6 border border-[#1a1a2e]/10 hover:border-[#c9a84c] hover:shadow-md transition-all rounded-sm">
                <div className="shrink-0 w-28 h-28 overflow-hidden rounded-sm">
                  <img
                    src={exhibit.image}
                    alt={exhibit.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#c9a84c] text-xs tracking-widest uppercase font-medium mb-1">
                    {exhibit.subtitle}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-2 leading-snug">
                    {exhibit.title}
                  </h3>
                  <p className="text-[#1a1a2e]/60 text-sm leading-relaxed line-clamp-2">
                    {exhibit.description}
                  </p>
                  <span className="inline-block mt-3 text-xs text-[#1a1a2e]/40 uppercase tracking-wide">
                    Always on view
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a2e] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Explore?
          </h2>
          <p className="text-white/60 text-base mb-8">
            Purchase your tickets online and skip the queue. Members enjoy free unlimited access to all galleries year-round.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/visit"
              className="px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#e8c96a] transition-colors rounded-sm"
            >
              Buy Tickets
            </Link>
            <Link
              href="/visit"
              className="px-8 py-4 border border-white/30 text-white font-medium text-sm tracking-wide hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors rounded-sm"
            >
              Become a Member
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

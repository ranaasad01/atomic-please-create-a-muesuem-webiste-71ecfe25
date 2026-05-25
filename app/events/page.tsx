import Link from "next/link";
import { Calendar, Clock, MapPin, Star, Tag } from 'lucide-react';
import { events } from "@/lib/data";

export const metadata = {
  title: "Events | Meridian Museum",
  description: "Discover lectures, workshops, tours, and special events at the Meridian Museum.",
};

function typeClass(type: string): string {
  const map: Record<string, string> = {
    "Guided Tour": "bg-blue-100 text-blue-800",
    "Workshop": "bg-green-100 text-green-800",
    "Lecture": "bg-purple-100 text-purple-800",
    "Special Event": "bg-yellow-100 text-yellow-800",
    "Film": "bg-red-100 text-red-800",
  };
  return map[type] || "bg-gray-100 text-gray-700";
}

const FILTER_ACTIVE = "px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded-sm bg-[#1a1a2e] text-white";
const FILTER_INACTIVE = "px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded-sm text-[#1a1a2e]/60 hover:bg-[#f5f0e8] hover:text-[#1a1a2e] border border-[#1a1a2e]/10";

export default function EventsPage() {
  const filters = ["All Events", "Guided Tours", "Workshops", "Lectures", "Special Events", "Family"];
  const eduPrograms = [
    "School group tours (K-12)",
    "University partnerships",
    "Teacher training workshops",
    "Family learning weekends",
    "After-school art clubs",
    "Summer holiday camps",
  ];

  return (
    <>
      <section className="bg-[#1a1a2e] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Meridian Museum
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-6">
            Events &amp; Programs
          </h1>
          <div className="w-16 h-0.5 bg-[#c9a84c] mb-6" />
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            From intimate curator-led tours to grand opening galas, our events programme brings the museum to life. Join us for lectures, workshops, film screenings, and family activities throughout the year.
          </p>
        </div>
      </section>

      <section className="py-6 bg-white border-b border-[#1a1a2e]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter, i) => (
              <button key={filter} className={i === 0 ? FILTER_ACTIVE : FILTER_INACTIVE}>
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.map((event) => {
              const badgeClass = "text-xs font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wide " + typeClass(event.type);
              return (
                <div key={event.id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
                  <div className="relative overflow-hidden h-52">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/60 to-transparent" />
                    {event.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#c9a84c] text-[#1a1a2e] text-xs font-bold px-3 py-1 tracking-wide uppercase">
                          Featured
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4">
                      <span className={badgeClass}>{event.type}</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-3 leading-snug">
                      {event.title}
                    </h3>
                    <div className="space-y-1.5 mb-4">
                      <p className="text-[#1a1a2e]/60 text-xs flex items-center gap-2">
                        <Calendar size={13} className="text-[#c9a84c] shrink-0" />
                        {event.date}
                      </p>
                      <p className="text-[#1a1a2e]/60 text-xs flex items-center gap-2">
                        <Clock size={13} className="text-[#c9a84c] shrink-0" />
                        {event.time}
                      </p>
                      <p className="text-[#1a1a2e]/60 text-xs flex items-center gap-2">
                        <MapPin size={13} className="text-[#c9a84c] shrink-0" />
                        {event.location}
                      </p>
                      <p className="text-[#1a1a2e]/60 text-xs flex items-center gap-2">
                        <Tag size={13} className="text-[#c9a84c] shrink-0" />
                        {event.price}
                      </p>
                    </div>
                    <p className="text-[#1a1a2e]/60 text-sm leading-relaxed flex-1 mb-5">
                      {event.description}
                    </p>
                    <Link
                      href="/visit"
                      className="block w-full text-center py-3 bg-[#1a1a2e] text-white text-sm font-semibold tracking-wide hover:bg-[#c9a84c] hover:text-[#1a1a2e] transition-colors rounded-sm"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
                Group &amp; Private Events
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-4">
                Host Your Event at Meridian
              </h2>
              <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-4">
                The Meridian Museum offers a stunning backdrop for corporate events, private dinners, product launches, and celebrations. Our Grand Hall, rooftop terrace, and intimate gallery spaces can accommodate groups from 20 to 500 guests.
              </p>
              <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-8">
                Our dedicated events team will work with you to create a bespoke experience — from exclusive after-hours gallery access to custom curator-led tours and catering by our award-winning restaurant partner.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1a1a2e] text-white font-semibold text-sm tracking-wide hover:bg-[#c9a84c] hover:text-[#1a1a2e] transition-colors rounded-sm"
              >
                Enquire About Private Events
              </Link>
            </div>
            <div className="bg-[#f5f0e8] rounded-sm p-6">
              <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-4">
                Education Programs
              </h3>
              <ul className="space-y-3">
                {eduPrograms.map((program, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#1a1a2e]/70">
                    <Star size={13} className="text-[#c9a84c] shrink-0 mt-0.5" />
                    {program}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

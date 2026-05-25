import Link from "next/link";
import { teamMembers } from "@/lib/data";

export const metadata = {
  title: "About | Meridian Museum",
  description: "Learn about the history, mission, and team behind the Meridian Museum of Art & Culture.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#1a1a2e] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Our Story
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-6">
            About Meridian
          </h1>
          <div className="w-16 h-0.5 bg-[#c9a84c] mb-6" />
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            For over 137 years, the Meridian Museum of Art and Culture has been a place of discovery, reflection, and wonder — a sanctuary where the past speaks to the present and art transcends boundaries.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
                Est. 1887
              </p>
              <h2 className="font-serif text-4xl font-bold text-[#1a1a2e] mb-6 leading-tight">
                A Legacy of Art &amp; Discovery
              </h2>
              <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-5">
                The Meridian Museum was founded in 1887 by industrialist and philanthropist Charles Alderton Meridian, who believed that access to great art and cultural heritage should not be the privilege of the few. With an initial gift of 400 objects from his personal collection, he opened the museum&apos;s doors to the public free of charge.
              </p>
              <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-5">
                Over the following decades, the collection grew through landmark acquisitions, generous bequests, and ambitious international loans. The museum&apos;s neoclassical building — designed by architect Helena Forsythe and completed in 1901 — was designated a National Historic Landmark in 1972.
              </p>
              <p className="text-[#1a1a2e]/60 text-base leading-relaxed">
                Today, the Meridian is home to over 12,000 works spanning five millennia and six continents, welcoming more than 500,000 visitors each year. It remains one of the most visited cultural institutions in North America.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.squarespace-cdn.com/content/v1/688281ba3eef98079f6ddc0e/1d4b168e-57d6-4209-9bdb-d0264c07fefc/MMA-Traditional-View.jpg"
                alt="Meridian Museum historic photograph"
                className="w-full h-96 object-cover rounded-sm shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#c9a84c] text-[#1a1a2e] p-5 rounded-sm shadow-lg">
                <p className="font-serif text-4xl font-bold">1887</p>
                <p className="text-xs font-semibold uppercase tracking-wider mt-1">Year Founded</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Our Purpose
            </p>
            <h2 className="font-serif text-4xl font-bold text-[#1a1a2e] mb-6">
              Mission &amp; Values
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mb-8" />
            <blockquote className="font-serif text-2xl italic text-[#1a1a2e]/80 leading-relaxed">
              &ldquo;To collect, preserve, and interpret the art and material culture of humanity — and to make these treasures accessible to all, inspiring curiosity, empathy, and a deeper understanding of our shared world.&rdquo;
            </blockquote>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Preserve",
                desc: "We are stewards of irreplaceable cultural heritage, employing world-class conservation scientists to ensure these works survive for future generations.",
                icon: "🏛️",
              },
              {
                title: "Educate",
                desc: "Through exhibitions, public programs, and partnerships with schools and universities, we make art and history accessible to learners of all ages and backgrounds.",
                icon: "📚",
              },
              {
                title: "Inspire",
                desc: "We believe that encountering great art changes people. Our mission is to create moments of genuine wonder, reflection, and connection for every visitor.",
                icon: "✨",
              },
            ].map((value) => (
              <div key={value.title} className="text-center p-8 bg-[#f5f0e8] rounded-sm">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-[#1a1a2e] mb-3">{value.title}</h3>
                <p className="text-[#1a1a2e]/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
              The People Behind the Museum
            </p>
            <h2 className="font-serif text-4xl font-bold text-[#1a1a2e] mb-4">
              Our Leadership Team
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative overflow-hidden rounded-sm mb-5 h-64">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#1a1a2e]/0 group-hover:bg-[#1a1a2e]/30 transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-1">{member.name}</h3>
                <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-wider mb-3">{member.title}</p>
                <p className="text-[#1a1a2e]/60 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1a1a2e] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "137", label: "Years of History" },
              { number: "12,000+", label: "Works in Collection" },
              { number: "500K+", label: "Annual Visitors" },
              { number: "40,000+", label: "Students Reached Yearly" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl sm:text-5xl font-bold text-[#c9a84c] mb-2">{stat.number}</p>
                <p className="text-white/60 text-sm tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#1a1a2e]/40 text-xs tracking-[0.3em] uppercase font-medium mb-8">
            Partner Institutions
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-40">
            {["Musée du Louvre", "British Museum", "Smithsonian", "Rijksmuseum", "Musée d'Orsay", "MoMA"].map((partner) => (
              <span key={partner} className="font-serif text-lg font-bold text-[#1a1a2e] tracking-wide">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f0e8] py-16 border-t border-[#1a1a2e]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1a1a2e] mb-4">
            Support the Museum
          </h2>
          <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-8">
            The Meridian Museum is a non-profit institution. Your membership, donation, or corporate partnership directly funds our exhibitions, conservation work, and free education programs for thousands of children each year.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[#1a1a2e] text-white font-semibold text-sm tracking-wide hover:bg-[#c9a84c] hover:text-[#1a1a2e] transition-colors rounded-sm"
            >
              Become a Member
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-[#1a1a2e] text-[#1a1a2e] font-semibold text-sm tracking-wide hover:bg-[#1a1a2e] hover:text-white transition-colors rounded-sm"
            >
              Make a Donation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { collections } from "@/lib/data";

export const metadata = {
  title: "Collections | Meridian Museum",
  description: "Browse the permanent collections of the Meridian Museum of Art & Culture.",
};

const categories = ["All", "Fine Art", "Archaeology", "Decorative Arts", "Photography", "Textiles", "Works on Paper"];

export default function CollectionsPage() {
  return (
    <>
      <section className="bg-[#1a1a2e] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Meridian Museum
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-6">
            The Collection
          </h1>
          <div className="w-16 h-0.5 bg-[#c9a84c] mb-6" />
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Our permanent collection of over 12,000 objects spans five millennia and six continents. From ancient Egyptian artifacts to contemporary photography, each work tells a story of human ingenuity, devotion, and beauty.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-[#1a1a2e]/10 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-4">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={i === 0
                  ? "shrink-0 px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded-sm bg-[#1a1a2e] text-white"
                  : "shrink-0 px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded-sm text-[#1a1a2e]/60 hover:text-[#1a1a2e] hover:bg-[#f5f0e8]"
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((col) => (
              <div key={col.id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                <div className="relative overflow-hidden h-52">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-xs leading-relaxed">{col.description}</p>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-[#c9a84c] text-xs font-semibold uppercase tracking-wider">
                    {col.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#1a1a2e] mt-1 mb-1">
                    {col.title}
                  </h3>
                  <p className="text-[#1a1a2e]/50 text-xs">
                    {col.count.toLocaleString()} objects
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
                Collection Highlights
              </p>
              <h2 className="font-serif text-4xl font-bold text-[#1a1a2e] mb-6 leading-tight">
                Masterworks That Define Our Collection
              </h2>
              <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-6">
                Among our 12,000 objects are works of singular importance — pieces that have shaped art history, defined cultural movements, or survived against extraordinary odds to reach us today.
              </p>
              <p className="text-[#1a1a2e]/60 text-base leading-relaxed mb-8">
                Our curatorial team has identified over 200 highlight objects that every visitor should encounter: from a 3,500-year-old Egyptian canopic jar to a monumental Monet water lily panel acquired in 1923.
              </p>
              <Link
                href="/exhibitions"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1a1a2e] text-white font-semibold text-sm tracking-wide hover:bg-[#c9a84c] hover:text-[#1a1a2e] transition-colors rounded-sm"
              >
                View Exhibitions
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://www.worldhistory.org/img/r/p/1500x1500/1151.jpg"
                alt="Ancient Greek vase"
                className="w-full h-48 object-cover rounded-sm"
              />
              <img
                src="https://www.worldhistory.org/img/r/p/1500x1500/1151.jpg"
                alt="Impressionist painting"
                className="w-full h-48 object-cover rounded-sm mt-8"
              />
              <img
                src="https://picsum.photos/seed/f275ed988838/800/600"
                alt="Bronze sculpture"
                className="w-full h-48 object-cover rounded-sm -mt-4"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Statue_of_a_Victorious_Youth%2C_front_-_Getty_Museum_%2877.AB.30%29.jpg"
                alt="Medieval tapestry"
                className="w-full h-48 object-cover rounded-sm mt-4"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1a1a2e] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "Online Database",
                desc: "Search our full collection catalogue of 12,000+ objects, with high-resolution images and scholarly notes.",
                cta: "Search Collection",
              },
              {
                title: "Research Library",
                desc: "Our 80,000-volume art history library is open to researchers by appointment, Tuesday through Friday.",
                cta: "Book a Visit",
              },
              {
                title: "Conservation Lab",
                desc: "Learn about our world-class conservation work through public tours and behind-the-scenes programmes.",
                cta: "Learn More",
              },
            ].map((item) => (
              <div key={item.title} className="p-6">
                <h3 className="font-serif text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-5">{item.desc}</p>
                <button className="text-[#c9a84c] text-sm font-semibold border-b border-[#c9a84c]/40 hover:border-[#c9a84c] pb-0.5 transition-colors">
                  {item.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

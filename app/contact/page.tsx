import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Meridian Museum",
  description: "Get in touch with the Meridian Museum of Art & Culture — general enquiries, press, education, and private events.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#1a1a2e] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Get in Touch
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-6">
            Contact Us
          </h1>
          <div className="w-16 h-0.5 bg-[#c9a84c] mb-6" />
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            We would love to hear from you. Whether you have a question about our exhibitions, want to book a group visit, or are interested in supporting the museum, our team is here to help.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-serif text-3xl font-bold text-[#1a1a2e] mb-2">Send Us a Message</h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] mb-8" />
              <ContactForm />
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-sm p-6 shadow-sm">
                <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-5">Contact Information</h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-[#c9a84c]/20 rounded-full flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-[#c9a84c]" />
                    </div>
                    <div>
                      <p className="text-[#1a1a2e]/50 text-xs uppercase tracking-wider mb-1">Address</p>
                      <p className="text-[#1a1a2e] text-sm leading-relaxed">
                        12 Museum Boulevard<br />New York, NY 10001
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-[#c9a84c]/20 rounded-full flex items-center justify-center shrink-0">
                      <Phone size={16} className="text-[#c9a84c]" />
                    </div>
                    <div>
                      <p className="text-[#1a1a2e]/50 text-xs uppercase tracking-wider mb-1">Phone</p>
                      <a href="tel:+12125550100" className="text-[#1a1a2e] text-sm hover:text-[#c9a84c] transition-colors">
                        +1 (212) 555-0100
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-[#c9a84c]/20 rounded-full flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-[#c9a84c]" />
                    </div>
                    <div>
                      <p className="text-[#1a1a2e]/50 text-xs uppercase tracking-wider mb-1">Email</p>
                      <a href="mailto:info@meridianmuseum.org" className="text-[#1a1a2e] text-sm hover:text-[#c9a84c] transition-colors">
                        info@meridianmuseum.org
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-[#c9a84c]/20 rounded-full flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-[#c9a84c]" />
                    </div>
                    <div>
                      <p className="text-[#1a1a2e]/50 text-xs uppercase tracking-wider mb-1">Hours</p>
                      <p className="text-[#1a1a2e] text-sm leading-relaxed">
                        Tue–Thu: 10am–6pm<br />
                        Fri: 10am–9pm<br />
                        Sat: 9am–8pm<br />
                        Sun: 10am–6pm
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-[#1a1a2e] rounded-sm p-6 text-white">
                <h3 className="font-serif text-xl font-bold mb-4">Specialist Enquiries</h3>
                <ul className="space-y-3">
                  {[
                    { dept: "Press & Media", email: "press@meridianmuseum.org" },
                    { dept: "Education & Schools", email: "education@meridianmuseum.org" },
                    { dept: "Private Events", email: "events@meridianmuseum.org" },
                    { dept: "Membership", email: "membership@meridianmuseum.org" },
                    { dept: "Donations & Giving", email: "giving@meridianmuseum.org" },
                  ].map((item) => (
                    <li key={item.dept} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">{item.dept}</p>
                      <a href={"mailto:" + item.email} className="text-white/80 text-sm hover:text-[#c9a84c] transition-colors">
                        {item.email}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Group Visits",
                desc: "Planning a group visit for 10 or more? We offer discounted admission, dedicated gallery guides, and pre-visit resources for schools, universities, and community groups.",
                cta: "Book a Group Visit",
              },
              {
                title: "Press & Media",
                desc: "For press accreditation, image requests, interview opportunities, and media kits, please contact our communications team directly.",
                cta: "Media Enquiries",
              },
              {
                title: "Careers",
                desc: "Join our team of passionate curators, educators, and cultural professionals. View current vacancies and internship opportunities at Meridian.",
                cta: "View Vacancies",
              },
            ].map((item) => (
              <div key={item.title} className="p-6 border border-[#1a1a2e]/10 rounded-sm hover:border-[#c9a84c] hover:shadow-md transition-all">
                <h3 className="font-serif text-xl font-bold text-[#1a1a2e] mb-3">{item.title}</h3>
                <p className="text-[#1a1a2e]/60 text-sm leading-relaxed mb-5">{item.desc}</p>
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

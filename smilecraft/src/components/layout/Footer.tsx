import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { NAV_LINKS, CLINIC_INFO, SERVICES } from "@/lib/constants";

export default function Footer() {
  const serviceLinks = SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#0D1B2A] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group" aria-label="SmileCraft Dental Home">
              <div className="w-9 h-9">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="20" cy="20" r="20" fill="#12B886" />
                  <path
                    d="M20 8C15.5 8 12 11 12 15c0 2.5.8 4.5 1.5 6.5.7 2 1.5 4.5 1.5 7.5 0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2 0-3 .8-5.5 1.5-7.5C27.2 19.5 28 17.5 28 15c0-4-3.5-7-8-7z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="font-heading font-bold text-xl text-white">SmileCraft</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              {CLINIC_INFO.tagline}. Advanced dental care with a gentle touch, trusted by 5,000+ patients in Jaipur.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { href: "https://facebook.com", label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { href: "https://instagram.com", label: "Instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z" },
                { href: "https://twitter.com", label: "X / Twitter", path: "M4 4l16 16M4 20 20 4" },
              ].map(({ href, label, path }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0B6E4F] transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#12B886] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#12B886] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book-appointment"
                  className="text-sm text-[#12B886] hover:text-white transition-colors font-medium flex items-center gap-1.5 group"
                >
                  <span className="w-1 h-1 rounded-full bg-[#12B886]" />
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Our Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm text-gray-400 hover:text-[#12B886] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#12B886] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-sm text-[#12B886] hover:text-white transition-colors font-medium"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#12B886] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm text-gray-400 leading-relaxed">{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#12B886] flex-shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="text-sm text-gray-400 hover:text-[#12B886] transition-colors"
                >
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#12B886] flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-sm text-gray-400 hover:text-[#12B886] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#12B886] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm text-gray-400">{CLINIC_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Made with care in Jaipur 🦷
          </p>
        </div>
      </div>
    </footer>
  );
}

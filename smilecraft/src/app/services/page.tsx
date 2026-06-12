import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Zap, Sparkles, Smile, Shield, Crown, Heart, Star, AlertCircle } from "lucide-react";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Dental Services",
  description:
    "Explore SmileCraft Dental's full range of services — implants, whitening, Invisalign, root canals, crowns, kids dentistry, smile makeovers and emergency care.",
  openGraph: {
    title: "Dental Services | SmileCraft Dental",
    description: "Comprehensive dental services in Jaipur. Book your appointment today.",
    url: "https://smilecraftdental.com/services",
  },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Sparkles, Smile, Shield, Crown, Heart, Stars: Star, AlertCircle,
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            What We Offer
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D1B2A] mb-6">
            Our Dental Services
          </h1>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            From routine care to advanced smile transformations — all under one roof in Vaishali Nagar, Jaipur.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Zap;
            const isEven = i % 2 === 0;
            return (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-[#F8FAFC] rounded-2xl p-8 scroll-mt-24"
              >
                {/* Content */}
                <div className={isEven ? "order-1" : "order-1 lg:order-2"}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0B6E4F] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-heading text-2xl font-bold text-[#0D1B2A]">{service.title}</h2>
                      {service.price && (
                        <span className="text-sm font-semibold text-[#0B6E4F]">{service.price}</span>
                      )}
                    </div>
                  </div>

                  <p className="text-[#64748B] leading-relaxed mb-5">{service.description}</p>

                  {service.whatToExpect && (
                    <div className="bg-white rounded-xl p-4 mb-5 border border-gray-100">
                      <p className="text-xs font-semibold text-[#0B6E4F] uppercase tracking-wider mb-2">
                        What to Expect
                      </p>
                      <p className="text-sm text-[#0D1B2A] leading-relaxed">{service.whatToExpect}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 mb-6">
                    <ul className="space-y-2 flex-1">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-[#0D1B2A]">
                          <CheckCircle className="w-4 h-4 text-[#0B6E4F] mt-0.5 flex-shrink-0" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {service.duration && (
                      <div className="flex items-center gap-2 text-sm text-[#64748B] self-start bg-white rounded-lg px-3 py-2 border border-gray-100">
                        <Clock className="w-4 h-4 text-[#0B6E4F]" aria-hidden="true" />
                        {service.duration}
                      </div>
                    )}
                  </div>

                  <Button
                    asChild
                    className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold"
                  >
                    <Link
                      href={`/book-appointment?treatment=${encodeURIComponent(service.title)}`}
                    >
                      Book This Treatment
                    </Link>
                  </Button>
                </div>

                {/* Visual */}
                <div className={`${isEven ? "order-2" : "order-2 lg:order-1"} flex justify-center`}>
                  <div className="w-full max-w-xs h-48 rounded-2xl bg-gradient-to-br from-[#0B6E4F] to-[#12B886] flex flex-col items-center justify-center shadow-lg shadow-[#0B6E4F]/20">
                    <Icon className="w-16 h-16 text-white mb-2" aria-hidden="true" />
                    <p className="text-white font-heading font-semibold text-sm">{service.title}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#0B6E4F] to-[#0D1B2A]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Not Sure Which Treatment You Need?
          </h2>
          <p className="text-white/70 mb-8">
            Book a free 20-minute consultation. Our doctors will assess your smile and recommend the best plan for you.
          </p>
          <Button asChild size="lg" className="bg-white text-[#0B6E4F] hover:bg-[#F8FAFC] font-semibold px-10">
            <Link href="/book-appointment">Book Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

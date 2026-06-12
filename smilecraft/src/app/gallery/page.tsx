import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View before and after smile transformations at SmileCraft Dental — implants, veneers, aligners, whitening results and more from our Jaipur clinic.",
  openGraph: {
    title: "Gallery | SmileCraft Dental",
    description: "Before & after smile transformation results from SmileCraft Dental.",
    url: "https://smilecraftdental.com/gallery",
  },
};

const galleryItems = [
  { label: "Smile Makeover", gradient: "from-[#0B6E4F] to-[#12B886]", tag: "Before & After" },
  { label: "Dental Implants", gradient: "from-[#1A94E0] to-[#0B6E4F]", tag: "Result" },
  { label: "Teeth Whitening", gradient: "from-[#12B886] to-[#1A94E0]", tag: "Before & After" },
  { label: "Clear Aligners", gradient: "from-[#0D1B2A] to-[#0B6E4F]", tag: "12-month journey" },
  { label: "Dental Crown", gradient: "from-[#0B6E4F] to-[#0D1B2A]", tag: "Result" },
  { label: "Kids' Dentistry", gradient: "from-[#1A94E0] to-[#12B886]", tag: "Healthy smile" },
  { label: "Veneers", gradient: "from-[#12B886] to-[#0B6E4F]", tag: "Before & After" },
  { label: "Root Canal", gradient: "from-[#0D1B2A] to-[#1A94E0]", tag: "Recovery" },
  { label: "Composite Bonding", gradient: "from-[#0B6E4F] to-[#1A94E0]", tag: "Result" },
  { label: "Full Mouth Rehab", gradient: "from-[#1A94E0] to-[#0D1B2A]", tag: "Transformation" },
  { label: "Invisalign", gradient: "from-[#12B886] to-[#0D1B2A]", tag: "8-month journey" },
  { label: "Emergency Repair", gradient: "from-[#0D1B2A] to-[#12B886]", tag: "Same-day fix" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Before &amp; After
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D1B2A] mb-6">
            Smile Transformations
          </h1>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Real results from real patients. Every smile tells a story of renewed confidence.
          </p>
        </div>
      </section>

      {/* Masonry gallery */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`break-inside-avoid rounded-2xl bg-gradient-to-br ${item.gradient} overflow-hidden group cursor-pointer hover:-translate-y-1 transition-transform duration-300`}
                style={{ height: `${200 + (i % 3) * 60}px` }}
              >
                <div className="relative w-full h-full flex flex-col items-center justify-center p-6">
                  <span className="absolute top-3 right-3 bg-white/20 text-white text-xs font-medium px-2 py-1 rounded-full">
                    {item.tag}
                  </span>
                  <div className="text-4xl mb-2">🦷</div>
                  <p className="font-heading font-bold text-white text-center text-lg">{item.label}</p>
                  <p className="text-white/60 text-xs mt-1">SmileCraft Dental</p>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#0D1B2A]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                    <p className="text-white text-sm font-medium">View Details</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-[#64748B] mt-6">
            * All results shown are from actual SmileCraft Dental patients with their consent.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-2xl font-bold text-[#0D1B2A] mb-3">
            Ready for Your Transformation?
          </h2>
          <p className="text-[#64748B] mb-8">
            Book a consultation and see what&apos;s possible for your smile.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold px-8">
              <Link href="/book-appointment">Book Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-[#0B6E4F] text-[#0B6E4F] hover:bg-[#0B6E4F] hover:text-white font-semibold px-8 transition-colors">
              <Link href="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Patient Reviews",
  description:
    "Read verified patient testimonials and reviews for SmileCraft Dental — trusted by 5,000+ patients in Jaipur with a 4.9-star Google rating.",
  openGraph: {
    title: "Patient Reviews | SmileCraft Dental",
    description: "5,000+ happy patients. 4.9 stars on Google. Read their stories.",
    url: "https://smilecraftdental.com/testimonials",
  },
};

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Patient Stories
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D1B2A] mb-6">
            What Our Patients Say
          </h1>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Genuine experiences from real patients — because your smile deserves the best.
          </p>
        </div>
      </section>

      {/* Rating summary */}
      <section className="py-12 bg-[#0B6E4F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="flex justify-center gap-1 mb-2" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-2xl" aria-hidden="true">★</span>
                ))}
              </div>
              <p className="font-heading text-4xl font-bold text-white">4.9</p>
              <p className="text-white/70 text-sm mt-1">Average Rating</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-bold text-white mb-1">500+</p>
              <p className="text-white/70 text-sm">Google Reviews</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-bold text-white mb-1">98%</p>
              <p className="text-white/70 text-sm">Would Recommend</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:shadow-[#0B6E4F]/8 hover:-translate-y-1 transition-all duration-300"
              >
                <Quote className="w-8 h-8 text-[#0B6E4F]/20 mb-3" aria-hidden="true" />
                <p className="text-[#0D1B2A] text-sm leading-relaxed mb-6">{t.review}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0B6E4F] to-[#12B886] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {t.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D1B2A] text-sm">{t.name}</p>
                      <p className="text-xs text-[#64748B]">{t.date}</p>
                    </div>
                  </div>
                  <div
                    className="flex gap-0.5"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: t.rating }).map((_, n) => (
                      <span key={n} className="text-amber-400 text-sm" aria-hidden="true">★</span>
                    ))}
                  </div>
                </div>
                <Badge className="bg-[#0B6E4F]/10 text-[#0B6E4F] border-0 text-xs hover:bg-[#0B6E4F]/20">
                  {t.treatment}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google review badge */}
      <section className="py-12 bg-[#F8FAFC]">
        <div className="max-w-md mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <span className="font-semibold text-[#0D1B2A]">Google Reviews</span>
            </div>
            <div className="flex justify-center gap-1 mb-1" aria-label="4.9 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-amber-400 text-xl" aria-hidden="true">★</span>
              ))}
            </div>
            <p className="font-heading text-3xl font-bold text-[#0D1B2A]">4.9 / 5</p>
            <p className="text-[#64748B] text-sm mt-1">Based on 500+ reviews</p>
          </div>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold px-8">
              <Link href="/book-appointment">Join Our Happy Patients</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Award, Heart, Lightbulb } from "lucide-react";
import { CLINIC_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About SmileCraft Dental",
  description:
    "Learn about SmileCraft Dental — founded in 2010, our mission, values, and the team dedicated to transforming smiles in Jaipur.",
  openGraph: {
    title: "About SmileCraft Dental",
    description: "Our story, mission, and the team behind Jaipur's most trusted dental clinic.",
    url: "https://smilecraftdental.com/about",
  },
};

const pillars = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description:
      "Every patient is treated as a person, not just a case. We take time to listen, explain, and ensure you're comfortable throughout your visit. No rushing, no judgment — just genuine care.",
  },
  {
    icon: Award,
    title: "Clinical Excellence",
    description:
      "Our doctors hold postgraduate qualifications and undergo continuous professional development. We invest in the latest equipment and techniques so your outcomes are consistently world-class.",
  },
  {
    icon: Lightbulb,
    title: "Accessible Innovation",
    description:
      "Advanced dentistry shouldn't break the bank. We offer flexible payment plans, transparent pricing, and insurance support to make exceptional dental care accessible to every family.",
  },
];

const accreditations = [
  "Indian Dental Association (IDA) Member",
  "International Congress of Oral Implantologists (ICOI) Fellow",
  "Invisalign Certified Provider",
  "ISO 9001:2015 Quality Management",
  "Infection Control Standards — ADA Guidelines",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Our Story
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D1B2A] mb-6">
            About {CLINIC_INFO.name}
          </h1>
          <p className="text-[#64748B] text-lg leading-relaxed max-w-2xl mx-auto">
            Founded in 2010 with a simple belief: everyone deserves a healthy, beautiful smile — regardless of age or background.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-[#0D1B2A] mb-6">
                From One Chair to a<br />
                <span className="text-[#0B6E4F]">Full-Service Clinic</span>
              </h2>
              <div className="space-y-4 text-[#64748B] leading-relaxed">
                <p>
                  SmileCraft Dental was born in 2010 when Dr. Aryan Mehta returned from advanced training in Singapore with a clear vision: to bring pain-free, technology-driven dental care to the families of Jaipur — at an honest price.
                </p>
                <p>
                  What began as a modest two-chair clinic in Vaishali Nagar has grown into a 10-chair, state-of-the-art dental centre with specialists in orthodontics, implantology, paediatric dentistry, and cosmetic surgery, all under one roof.
                </p>
                <p>
                  Over 5,000 patients later, our core values remain unchanged: every person who walks through our doors deserves to feel heard, cared for, and confident in the treatment they receive.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { value: "2010", label: "Founded" },
                  { value: "5,000+", label: "Patients treated" },
                  { value: "3", label: "Specialist doctors" },
                  { value: "10", label: "Treatment chairs" },
                ].map(({ value, label }) => (
                  <div key={label} className="bg-[#F8FAFC] rounded-xl p-4">
                    <p className="font-heading text-2xl font-bold text-[#0B6E4F]">{value}</p>
                    <p className="text-sm text-[#64748B]">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Team photo placeholder */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0B6E4F] to-[#12B886] h-80 flex items-center justify-center shadow-xl shadow-[#0B6E4F]/20">
              <div className="text-center text-white">
                <div className="text-5xl mb-3">👨‍⚕️👩‍⚕️👨‍⚕️</div>
                <p className="font-heading text-xl font-semibold">The SmileCraft Team</p>
                <p className="text-white/70 text-sm mt-1">Jaipur&apos;s dental specialists</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-[#0D1B2A]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-white/70 text-xl leading-relaxed italic font-heading">
            &ldquo;To make excellent dental care accessible, affordable, and absolutely free of fear — so that every person in Jaipur can smile with complete confidence.&rdquo;
          </p>
          <div className="mt-8 w-16 h-1 bg-[#12B886] mx-auto rounded-full" />
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
              Our Three Pillars
            </h2>
            <p className="text-[#64748B] text-lg max-w-xl mx-auto">
              Every decision we make — from equipment purchases to staff training — comes back to these values.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#0B6E4F] flex items-center justify-center mb-6">
                  <pillar.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#0D1B2A] mb-3">{pillar.title}</h3>
                <p className="text-[#64748B] leading-relaxed text-sm">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#0D1B2A] mb-10">
            Accreditations & Certifications
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {accreditations.map((acc) => (
              <div key={acc} className="flex items-center gap-3 bg-[#F8FAFC] rounded-xl p-4 text-left">
                <CheckCircle className="w-5 h-5 text-[#0B6E4F] flex-shrink-0" aria-hidden="true" />
                <span className="text-[#0D1B2A] text-sm font-medium">{acc}</span>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Button asChild size="lg" className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold px-8">
              <Link href="/book-appointment">Book a Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

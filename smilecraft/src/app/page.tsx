import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import StatsSection from "@/components/sections/StatsSection";
import DoctorsSection from "@/components/sections/DoctorsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "SmileCraft Dental — Where Beautiful Smiles Begin",
  description:
    "Advanced dental care with a gentle touch in Jaipur. Dental implants, Invisalign, smile makeovers, root canals and more. Book your appointment today.",
  openGraph: {
    title: "SmileCraft Dental — Where Beautiful Smiles Begin",
    description:
      "Advanced dental care with a gentle touch. Trusted by 5,000+ patients in Jaipur.",
    url: "https://smilecraftdental.com",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <StatsSection />
      <DoctorsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}

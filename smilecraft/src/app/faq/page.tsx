import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions",
  description:
    "Answers to common dental questions about pain, cost, implants, braces, whitening, kids' first visit, emergencies and insurance at SmileCraft Dental Jaipur.",
  openGraph: {
    title: "FAQ | SmileCraft Dental",
    description: "Everything you need to know before your dental visit.",
    url: "https://smilecraftdental.com/faq",
  },
};

const categories = [
  { key: "general", label: "General", emoji: "💬" },
  { key: "treatments", label: "Treatments", emoji: "🦷" },
  { key: "pricing", label: "Pricing & Insurance", emoji: "💳" },
  { key: "emergency", label: "Emergency", emoji: "🚨" },
] as const;

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Common Questions
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D1B2A] mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Everything you need to know before your first visit or treatment.
          </p>
        </div>
      </section>

      {/* FAQ grouped by category */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {categories.map((cat) => {
            const items = FAQ_ITEMS.filter((f) => f.category === cat.key);
            if (items.length === 0) return null;
            return (
              <div key={cat.key} className="mb-12">
                <h2 className="font-heading text-2xl font-bold text-[#0D1B2A] mb-6 flex items-center gap-2">
                  <span>{cat.emoji}</span> {cat.label}
                </h2>
                <Accordion className="space-y-3">
                  {items.map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      value={faq.id}
                      className="border border-gray-100 rounded-xl px-5 bg-[#F8FAFC] hover:border-[#0B6E4F]/30 transition-colors data-[state=open]:border-[#0B6E4F]/40 data-[state=open]:bg-white"
                    >
                      <AccordionTrigger className="text-left font-semibold text-[#0D1B2A] hover:no-underline py-4 text-sm sm:text-base">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-[#64748B] text-sm leading-relaxed pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            );
          })}

          {/* Contact fallback */}
          <div className="mt-8 bg-[#0B6E4F]/5 border border-[#0B6E4F]/20 rounded-2xl p-8 text-center">
            <p className="font-heading text-xl font-bold text-[#0D1B2A] mb-2">
              Still have questions?
            </p>
            <p className="text-[#64748B] text-sm mb-6">
              Our team is happy to answer anything before your appointment.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button asChild className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" className="border-[#0B6E4F] text-[#0B6E4F] hover:bg-[#0B6E4F] hover:text-white font-semibold transition-colors">
                <Link href="/book-appointment">Book Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

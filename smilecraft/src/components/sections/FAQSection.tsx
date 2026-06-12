"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const homepageFaqs = FAQ_ITEMS.slice(0, 5);

  return (
    <section ref={ref} className="py-20 bg-white" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Common Questions
          </span>
          <h2 id="faq-heading" className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#64748B] text-lg">
            Everything you need to know before your visit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion className="space-y-3">
            {homepageFaqs.map((faq, i) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              >
                <AccordionItem
                  value={faq.id}
                  className="border border-gray-100 rounded-xl px-5 bg-[#F8FAFC] hover:border-[#0B6E4F]/30 transition-colors data-[state=open]:border-[#0B6E4F]/40 data-[state=open]:bg-white"
                >
                  <AccordionTrigger className="text-left font-semibold text-[#0D1B2A] hover:no-underline py-4 text-sm sm:text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#64748B] text-sm leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-10"
        >
          <p className="text-[#64748B] text-sm mb-4">Have more questions?</p>
          <Button
            asChild
            variant="outline"
            className="border-[#0B6E4F] text-[#0B6E4F] hover:bg-[#0B6E4F] hover:text-white font-semibold transition-colors"
          >
            <Link href="/faq">View All FAQs</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

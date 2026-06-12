"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-[#F8FAFC]" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Patient Stories
          </span>
          <h2 id="testimonials-heading" className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
            What Our Patients Say
          </h2>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Real experiences from real patients across Jaipur.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 3).map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:shadow-[#0B6E4F]/8 hover:-translate-y-1 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-[#0B6E4F]/20 mb-3" aria-hidden="true" />
              <p className="text-[#0D1B2A] text-sm leading-relaxed mb-6">{testimonial.review}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0B6E4F] to-[#12B886] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {testimonial.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0D1B2A] text-sm">{testimonial.name}</p>
                    <p className="text-xs text-[#64748B]">{testimonial.date}</p>
                  </div>
                </div>
                <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, n) => (
                    <span key={n} className="text-amber-400 text-sm" aria-hidden="true">★</span>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <Badge className="bg-[#0B6E4F]/10 text-[#0B6E4F] border-0 text-xs hover:bg-[#0B6E4F]/20">
                  {testimonial.treatment}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-10"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#0B6E4F] text-[#0B6E4F] hover:bg-[#0B6E4F] hover:text-white px-8 font-semibold transition-colors"
          >
            <Link href="/testimonials">Read All Reviews</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Zap, Sparkles, Smile, Shield, Crown, Heart, Star, AlertCircle, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Sparkles, Smile, Shield, Crown, Heart, Stars: Star, AlertCircle,
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-white" id="services" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            What We Offer
          </span>
          <h2 id="services-heading" className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
            Comprehensive Dental Care
          </h2>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            From routine check-ups to complete smile transformations, we offer everything you need under one roof.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Zap;
            return (
              <motion.div
                key={service.id}
                custom={i}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={fadeUp}
                className="group bg-white border border-gray-100 rounded-2xl p-6 hover:border-[#0B6E4F]/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0B6E4F]/10 transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B6E4F]/10 group-hover:bg-[#0B6E4F] flex items-center justify-center mb-4 transition-colors">
                  <Icon className="w-6 h-6 text-[#0B6E4F] group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#0D1B2A] mb-2">{service.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-1.5">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#0D1B2A]">
                      <CheckCircle className="w-4 h-4 text-[#0B6E4F] mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {service.price && (
                  <p className="mt-4 text-sm font-semibold text-[#0B6E4F]">{service.price}</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            size="lg"
            className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold px-8 gap-2"
          >
            <Link href="/services">
              View All Services <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}


"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HeartHandshake, Microscope, UserCheck, Clock, CreditCard } from "lucide-react";

const reasons = [
  {
    icon: HeartHandshake,
    title: "Pain-Free Treatment",
    description: "Modern anaesthesia and gentle techniques ensure a comfortable, anxiety-free experience.",
  },
  {
    icon: Microscope,
    title: "Latest Technology",
    description: "Digital X-rays, 3D scanning, CAD/CAM crowns and laser dentistry for precise results.",
  },
  {
    icon: UserCheck,
    title: "Expert Doctors",
    description: "A team of MDS-qualified specialists with 8-12 years of clinical experience each.",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description: "Open Mon-Sat 10AM-9PM and Sundays 10AM-2PM to fit your schedule.",
  },
  {
    icon: CreditCard,
    title: "Affordable EMI",
    description: "Zero-cost EMI plans over 6-12 months, plus all major insurance accepted.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-[#F8FAFC]" aria-labelledby="why-us-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: List */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                Why SmileCraft?
              </span>
              <h2 id="why-us-heading" className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
                Dentistry You Can<br />
                <span className="text-[#0B6E4F]">Trust & Afford</span>
              </h2>
              <p className="text-[#64748B] text-lg">
                We combine clinical excellence with genuine care — because a healthy smile should be accessible to everyone.
              </p>
            </motion.div>

            <div className="space-y-5">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  custom={i}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-full bg-[#0B6E4F] flex items-center justify-center flex-shrink-0">
                    <reason.icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0D1B2A] mb-1">{reason.title}</h3>
                    <p className="text-sm text-[#64748B]">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Decorative card stack */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative flex justify-center items-center min-h-[420px]"
          >
            {/* Card 1 - back */}
            <div className="absolute top-0 right-4 w-72 bg-[#0B6E4F]/10 border border-[#0B6E4F]/20 rounded-2xl p-6 rotate-3">
              <p className="text-sm font-semibold text-[#0B6E4F] mb-1">Success Rate</p>
              <p className="font-heading text-5xl font-bold text-[#0D1B2A]">98<span className="text-2xl">%</span></p>
              <p className="text-xs text-[#64748B] mt-2">Across all treatments since 2010</p>
            </div>

            {/* Card 2 - middle */}
            <div className="absolute top-12 left-4 w-72 bg-white border border-gray-100 rounded-2xl p-6 shadow-lg -rotate-2">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <span className="text-lg">&#11088;</span>
                </div>
                <div>
                  <p className="font-semibold text-[#0D1B2A] text-sm">Google Reviews</p>
                  <p className="text-xs text-[#64748B]">500+ verified reviews</p>
                </div>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(n => (
                  <span key={n} className="text-amber-400 text-lg">&#9733;</span>
                ))}
              </div>
              <p className="font-heading text-3xl font-bold text-[#0D1B2A] mt-1">4.9 / 5</p>
            </div>

            {/* Card 3 - front */}
            <div className="relative w-72 mt-32 bg-gradient-to-br from-[#0B6E4F] to-[#12B886] rounded-2xl p-6 shadow-xl shadow-[#0B6E4F]/25">
              <p className="text-white/80 text-sm font-medium mb-2">Patients Treated</p>
              <p className="font-heading text-5xl font-bold text-white">5,000<span className="text-2xl">+</span></p>
              <p className="text-white/70 text-xs mt-2">Smiles transformed since 2010</p>
              <div className="mt-4 flex gap-2">
                <span className="text-xl">&#128522;</span>
                <span className="text-xl">&#128513;</span>
                <span className="text-xl">&#129463;</span>
                <span className="text-xl">&#10024;</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

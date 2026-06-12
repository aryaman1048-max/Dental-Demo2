"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { Users, Award, Star, TrendingUp } from "lucide-react";
import { STATS } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users, Award, Star, TrendingUp,
};

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const motionVal = useMotionValue(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      const controls = animate(motionVal, value, { duration: 2, ease: "easeOut" as const });
      return controls.stop;
    }
  }, [inView, motionVal, value]);

  const display = useTransform(motionVal, (v) => {
    if (suffix === "â˜…") return v.toFixed(1) + suffix;
    if (suffix === "%") return Math.round(v) + suffix;
    return Math.round(v).toLocaleString() + suffix;
  });

  return (
    <span ref={ref} className="font-heading text-4xl sm:text-5xl font-bold text-white">
      <motion.span>{display}</motion.span>
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 bg-gradient-to-r from-[#0B6E4F] to-[#0D1B2A]"
      aria-labelledby="stats-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 id="stats-heading" className="font-heading text-3xl font-bold text-white mb-2">
            Numbers That Speak for Themselves
          </h2>
          <p className="text-white/70">Trusted by thousands of patients across Jaipur</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => {
            const Icon = iconMap[stat.icon] || Users;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center mx-auto mb-4 transition-colors">
                  <Icon className="w-7 h-7 text-[#12B886]" aria-hidden="true" />
                </div>
                <AnimatedNumber value={stat.numericValue} suffix={stat.suffix} />
                <p className="text-white/70 text-sm mt-2 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


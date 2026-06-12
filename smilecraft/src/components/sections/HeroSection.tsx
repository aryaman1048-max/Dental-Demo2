"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Star, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0FDF9]">
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#0B6E4F]/8 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#12B886]/10 blur-3xl" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-[#1A94E0]/6 blur-3xl -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-2 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-[#0B6E4F] animate-pulse" />
              Jaipur&apos;s Most Trusted Dental Clinic
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-heading text-4xl sm:text-5xl lg:text-[64px] font-bold text-[#0D1B2A] leading-tight"
            >
              Your Perfect
              <br />
              <span className="text-[#0B6E4F]">Smile</span> Starts
              <br />
              Here
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-lg text-[#64748B] leading-relaxed max-w-lg"
            >
              Advanced dental care with a gentle touch. Trusted by{" "}
              <span className="font-semibold text-[#0D1B2A]">5,000+ patients</span>
              {" "}in Jaipur. Experience painless, modern dentistry.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-3"
            >
              <Button
                asChild
                size="lg"
                className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold px-8 py-6 text-base shadow-lg shadow-[#0B6E4F]/25 hover:shadow-[#12B886]/30 transition-all"
              >
                <Link href="/book-appointment">Book Appointment</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#0B6E4F] text-[#0B6E4F] hover:bg-[#0B6E4F]/5 font-semibold px-8 py-6 text-base"
              >
                <Link href="/services">Our Services</Link>
              </Button>
            </motion.div>

            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-4 pt-2"
            >
              {[
                "Painless Treatment",
                "Modern Equipment",
                "Experienced Doctors",
              ].map((badge) => (
                <div key={badge} className="flex items-center gap-1.5 text-sm text-[#0D1B2A] font-medium">
                  <CheckCircle className="w-4 h-4 text-[#0B6E4F]" aria-hidden="true" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div className="rounded-3xl bg-gradient-to-br from-[#0B6E4F] to-[#12B886] p-10 shadow-2xl shadow-[#0B6E4F]/30">
                <div className="flex justify-center">
                  <svg
                    viewBox="0 0 200 220"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-48 h-52"
                    aria-label="Tooth illustration"
                    role="img"
                  >
                    <path
                      d="M100 20C70 20 48 40 48 65c0 18 8 32 14 46 6 14 10 30 10 55 0 6 5.4 11 12 11h32c6.6 0 12-5 12-11 0-25 4-41 10-55 6-14 14-28 14-46 0-25-22-45-52-45z"
                      fill="white"
                      fillOpacity="0.95"
                    />
                    <path
                      d="M80 140c0 20 5 40 10 60 1.5 5 5 8 10 8s8.5-3 10-8c5-20 10-40 10-60"
                      fill="white"
                      fillOpacity="0.7"
                    />
                    <ellipse cx="80" cy="55" rx="14" ry="18" fill="white" fillOpacity="0.3" />
                    <circle cx="155" cy="30" r="6" fill="white" fillOpacity="0.8" />
                    <circle cx="165" cy="50" r="4" fill="white" fillOpacity="0.6" />
                    <circle cx="148" cy="48" r="3" fill="white" fillOpacity="0.5" />
                    <circle cx="45" cy="35" r="5" fill="white" fillOpacity="0.7" />
                    <circle cx="35" cy="55" r="3" fill="white" fillOpacity="0.5" />
                  </svg>
                </div>
                <div className="text-center mt-4">
                  <p className="text-white/90 text-sm font-medium">Advanced Smile Transformations</p>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-1/4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B6E4F]/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#0B6E4F]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#0D1B2A] leading-none">5,000+</p>
                  <p className="text-xs text-[#64748B] mt-0.5">Happy Smiles</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-6 bottom-1/4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#0D1B2A] leading-none">4.9 Stars</p>
                  <p className="text-xs text-[#64748B] mt-0.5">Google Rating</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60V30C240 0 480 60 720 30C960 0 1200 60 1440 30V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

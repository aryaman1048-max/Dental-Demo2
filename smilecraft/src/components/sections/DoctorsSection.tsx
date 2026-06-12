"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DOCTORS } from "@/lib/constants";

const gradients = [
  "from-[#0B6E4F] to-[#12B886]",
  "from-[#1A94E0] to-[#0B6E4F]",
  "from-[#0D1B2A] to-[#1A94E0]",
];

export default function DoctorsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section ref={ref} className="py-20 bg-white" aria-labelledby="doctors-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Meet the Team
          </span>
          <h2 id="doctors-heading" className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
            Expert Doctors, Gentle Care
          </h2>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Our specialists bring decades of combined expertise to give you the best possible outcome.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DOCTORS.map((doctor, i) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-xl hover:shadow-[#0B6E4F]/10 transition-all duration-300"
              onMouseEnter={() => setHoveredId(doctor.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Avatar */}
              <div className={`relative h-52 bg-gradient-to-br ${gradients[i]} flex items-center justify-center`}>
                <div className="w-28 h-28 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center">
                  <span className="font-heading font-bold text-4xl text-white">{doctor.initials}</span>
                </div>

                {/* Bio overlay on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredId === doctor.id ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 bg-[#0D1B2A]/80 flex items-center justify-center p-6"
                >
                  <p className="text-white text-sm text-center leading-relaxed line-clamp-5">{doctor.bio}</p>
                </motion.div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-heading font-bold text-xl text-[#0D1B2A] mb-1">{doctor.name}</h3>
                <p className="text-[#64748B] text-sm mb-3">{doctor.title}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-[#0B6E4F]/10 text-[#0B6E4F] hover:bg-[#0B6E4F]/20 border-0 text-xs">
                    {doctor.specialty}
                  </Badge>
                  <Badge variant="outline" className="text-xs border-gray-200">
                    {doctor.experience} exp.
                  </Badge>
                </div>
                <p className="text-xs text-[#64748B] mb-4">{doctor.education}</p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-[#0B6E4F] text-[#0B6E4F] hover:bg-[#0B6E4F] hover:text-white transition-colors"
                >
                  <Link href={`/doctors#${doctor.id}`}>View Profile</Link>
                </Button>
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
            <Link href="/doctors">Meet All Doctors</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

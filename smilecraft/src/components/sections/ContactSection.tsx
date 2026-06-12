"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLINIC_INFO } from "@/lib/constants";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-[#F8FAFC]" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Get In Touch
          </span>
          <h2 id="contact-heading" className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
            Visit Us in Jaipur
          </h2>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Centrally located in Vaishali Nagar — easy access, ample parking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Emergency card */}
            <div className="bg-red-50 border border-red-100 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-red-600" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-red-700 mb-1">Dental Emergency?</p>
                <p className="text-red-600 text-sm mb-2">Call us immediately — same-day slots available.</p>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="font-bold text-red-700 text-lg hover:underline"
                  aria-label={`Emergency line: ${CLINIC_INFO.phone}`}
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            {/* Info list */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0B6E4F]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#0B6E4F]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-[#0D1B2A] text-sm mb-1">Address</p>
                  <p className="text-[#64748B] text-sm">{CLINIC_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0B6E4F]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#0B6E4F]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-[#0D1B2A] text-sm mb-1">Phone</p>
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="text-[#0B6E4F] text-sm hover:underline font-medium"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0B6E4F]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#0B6E4F]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-[#0D1B2A] text-sm mb-1">Email</p>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-[#0B6E4F] text-sm hover:underline font-medium"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0B6E4F]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#0B6E4F]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-[#0D1B2A] text-sm mb-1">Clinic Hours</p>
                  <p className="text-[#64748B] text-sm">{CLINIC_INFO.hours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <div className="w-full h-72 rounded-2xl overflow-hidden border border-gray-100 bg-[#0B6E4F]/5 flex items-center justify-center">
              {/* Replace src with real Google Maps embed URL */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.0!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA3NcKwNDcnMTQuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SmileCraft Dental location on Google Maps"
              />
            </div>
            <Button
              asChild
              className="w-full bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold"
            >
              <a
                href="https://maps.google.com/?q=Vaishali+Nagar+Jaipur+Rajasthan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to SmileCraft Dental on Google Maps"
              >
                Get Directions
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

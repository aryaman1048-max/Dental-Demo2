"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { contactSchema, type ContactFormData } from "@/lib/validations";
import { CLINIC_INFO } from "@/lib/constants";

function buildContactWhatsAppMessage(data: ContactFormData): string {
  return encodeURIComponent(
    `*Contact Form — SmileCraft Dental*\n\n` +
    `👤 *Name:* ${data.name}\n` +
    `📱 *Phone:* ${data.phone}\n` +
    `📧 *Email:* ${data.email}\n` +
    `💬 *Message:* ${data.message}\n\n` +
    `_Sent from SmileCraft Dental website_`
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    const url = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${buildContactWhatsAppMessage(data)}`;
    window.open(url, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Get In Touch
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D1B2A] mb-6">
            Contact Us
          </h1>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Questions, feedback, or ready to book? Reach out — we respond within the hour.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-5">
                <h2 className="font-heading text-xl font-bold text-[#0D1B2A]">Clinic Information</h2>

                {[
                  { icon: MapPin, label: "Address", value: CLINIC_INFO.address, href: undefined },
                  { icon: Phone, label: "Phone", value: CLINIC_INFO.phone, href: `tel:${CLINIC_INFO.phone}` },
                  { icon: Mail, label: "Email", value: CLINIC_INFO.email, href: `mailto:${CLINIC_INFO.email}` },
                  { icon: Clock, label: "Hours", value: CLINIC_INFO.hours, href: undefined },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#0B6E4F]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#0B6E4F]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0B6E4F] uppercase tracking-wider mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-[#0D1B2A] hover:text-[#0B6E4F] transition-colors font-medium">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-[#0D1B2A]">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-gray-100 h-56">
                {/* Replace src with real Google Maps embed URL */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.0!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA3NcKwNDcnMTQuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SmileCraft Dental location"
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
                  aria-label="Get directions on Google Maps"
                >
                  Get Directions
                </a>
              </Button>

              {/* Social */}
              <div className="flex gap-3">
                {[
                  { label: "Facebook", href: "https://facebook.com", icon: "f" },
                  { label: "Instagram", href: "https://instagram.com", icon: "in" },
                  { label: "Twitter", href: "https://twitter.com", icon: "tw" },
                ].map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-gray-100 flex items-center justify-center text-xs font-bold text-[#64748B] hover:bg-[#0B6E4F] hover:text-white hover:border-[#0B6E4F] transition-colors"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-[#0D1B2A] mb-6">Send a Message</h2>

              {submitted && (
                <div className="bg-[#0B6E4F] text-white px-4 py-3 rounded-xl flex items-center gap-2 mb-5">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <p className="text-sm">Message sent via WhatsApp! We&apos;ll reply shortly.</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-sm font-medium text-[#0D1B2A]">
                    Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    {...register("name")}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-invalid={!!errors.name}
                    className={errors.name ? "border-red-400" : "focus-visible:ring-[#0B6E4F]"}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-red-500 text-xs" role="alert">{errors.name.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-email" className="text-sm font-medium text-[#0D1B2A]">
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      {...register("email")}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      aria-invalid={!!errors.email}
                      className={errors.email ? "border-red-400" : "focus-visible:ring-[#0B6E4F]"}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-red-500 text-xs" role="alert">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-phone" className="text-sm font-medium text-[#0D1B2A]">
                      Phone <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="10-digit number"
                      {...register("phone")}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      aria-invalid={!!errors.phone}
                      className={errors.phone ? "border-red-400" : "focus-visible:ring-[#0B6E4F]"}
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" className="text-red-500 text-xs" role="alert">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-sm font-medium text-[#0D1B2A]">
                    Message <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you?"
                    rows={5}
                    {...register("message")}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    aria-invalid={!!errors.message}
                    className={`resize-none ${errors.message ? "border-red-400" : "focus-visible:ring-[#0B6E4F]"}`}
                  />
                  {errors.message && (
                    <p id="message-error" className="text-red-500 text-xs" role="alert">{errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#25D366] hover:bg-[#20c55b] text-white font-semibold gap-2"
                  aria-label="Send message via WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Send via WhatsApp
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

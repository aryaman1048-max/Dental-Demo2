"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle, MessageCircle, Calendar, User, Phone, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { appointmentSchema, type AppointmentFormData } from "@/lib/validations";
import { CLINIC_INFO, TREATMENTS_LIST } from "@/lib/constants";

function buildWhatsAppMessage(data: AppointmentFormData): string {
  return encodeURIComponent(
    `*New Appointment Request — SmileCraft Dental*\n\n` +
    `👤 *Name:* ${data.fullName}\n` +
    `📱 *Phone:* ${data.phone}\n` +
    `📧 *Email:* ${data.email}\n` +
    `📅 *Preferred Date:* ${data.date}\n` +
    `🦷 *Treatment:* ${data.treatment}\n` +
    `📝 *Notes:* ${data.notes || "None"}\n\n` +
    `_Sent from SmileCraft Dental website_`
  );
}

const today = new Date().toISOString().split("T")[0];

export default function BookAppointmentPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { notes: "" },
  });

  const onSubmit = (data: AppointmentFormData) => {
    const url = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${buildWhatsAppMessage(data)}`;
    window.open(url, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0FDF9] pt-24 pb-16">
      {/* Hero */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Schedule Your Visit
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-3">
            Book an Appointment
          </h1>
          <p className="text-[#64748B] text-base">
            Fill in your details and we&apos;ll confirm your slot via WhatsApp within 30 minutes.
          </p>
        </motion.div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white rounded-2xl shadow-xl shadow-[#0B6E4F]/8 border border-gray-100 overflow-hidden"
        >
          {/* Success banner */}
          {submitted && (
            <div className="bg-[#0B6E4F] text-white px-6 py-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">
                Redirected to WhatsApp! We&apos;ll confirm your appointment shortly.
              </p>
            </div>
          )}

          <div className="p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Row 1: Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName" className="text-sm font-medium text-[#0D1B2A] flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#0B6E4F]" aria-hidden="true" />
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="e.g. Rahul Sharma"
                    {...register("fullName")}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    aria-invalid={!!errors.fullName}
                    className={errors.fullName ? "border-red-400 focus-visible:ring-red-400" : "focus-visible:ring-[#0B6E4F]"}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="text-red-500 text-xs" role="alert">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-sm font-medium text-[#0D1B2A] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#0B6E4F]" aria-hidden="true" />
                    Mobile Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    {...register("phone")}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    aria-invalid={!!errors.phone}
                    className={errors.phone ? "border-red-400 focus-visible:ring-red-400" : "focus-visible:ring-[#0B6E4F]"}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="text-red-500 text-xs" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-medium text-[#0D1B2A] flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#0B6E4F]" aria-hidden="true" />
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  {...register("email")}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  aria-invalid={!!errors.email}
                  className={errors.email ? "border-red-400 focus-visible:ring-red-400" : "focus-visible:ring-[#0B6E4F]"}
                />
                {errors.email && (
                  <p id="email-error" className="text-red-500 text-xs" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Row 3: Date + Treatment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="date" className="text-sm font-medium text-[#0D1B2A] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0B6E4F]" aria-hidden="true" />
                    Preferred Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    min={today}
                    {...register("date")}
                    aria-describedby={errors.date ? "date-error" : undefined}
                    aria-invalid={!!errors.date}
                    className={errors.date ? "border-red-400 focus-visible:ring-red-400" : "focus-visible:ring-[#0B6E4F]"}
                  />
                  {errors.date && (
                    <p id="date-error" className="text-red-500 text-xs" role="alert">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="treatment" className="text-sm font-medium text-[#0D1B2A]">
                    Treatment <span className="text-red-500">*</span>
                  </Label>
                  <select
                    id="treatment"
                    aria-describedby={errors.treatment ? "treatment-error" : undefined}
                    aria-invalid={!!errors.treatment}
                    {...register("treatment")}
                    className={`w-full h-9 rounded-lg border px-3 py-1 text-sm bg-background outline-none transition-colors focus-visible:ring-2 ${errors.treatment ? "border-red-400 focus-visible:ring-red-400" : "border-input focus-visible:ring-[#0B6E4F] focus-visible:border-[#0B6E4F]"}`}
                  >
                    <option value="">Select treatment</option>
                    {TREATMENTS_LIST.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.treatment && (
                    <p id="treatment-error" className="text-red-500 text-xs" role="alert">
                      {errors.treatment.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 4: Notes */}
              <div className="space-y-1.5">
                <Label htmlFor="notes" className="text-sm font-medium text-[#0D1B2A] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#0B6E4F]" aria-hidden="true" />
                  Additional Notes{" "}
                  <span className="text-xs text-[#64748B] font-normal">(optional)</span>
                </Label>
                <Textarea
                  id="notes"
                  placeholder="Tell us about your concern, pain, or any specific requirement..."
                  rows={4}
                  {...register("notes")}
                  aria-describedby={errors.notes ? "notes-error" : undefined}
                  className={`resize-none ${errors.notes ? "border-red-400 focus-visible:ring-red-400" : "focus-visible:ring-[#0B6E4F]"}`}
                />
                <div className="flex justify-between">
                  {errors.notes ? (
                    <p id="notes-error" className="text-red-500 text-xs" role="alert">
                      {errors.notes.message}
                    </p>
                  ) : <span />}
                  <span className="text-xs text-[#64748B]">
                    {(watch("notes") || "").length}/500
                  </span>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-[#25D366] hover:bg-[#20c55b] text-white font-semibold py-6 text-base gap-2 transition-colors"
                aria-label="Book appointment on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Book Appointment on WhatsApp
              </Button>

              <p className="text-center text-xs text-[#64748B]">
                We&apos;ll confirm your slot within 30 minutes on WhatsApp.
              </p>
            </form>
          </div>
        </motion.div>

        {/* Info badges */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            { icon: "🔒", label: "Private & Secure" },
            { icon: "⚡", label: "Fast Confirmation" },
            { icon: "🦷", label: "No Hidden Charges" },
          ].map((item) => (
            <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-3 text-center">
              <div className="text-xl mb-1">{item.icon}</div>
              <p className="text-xs text-[#64748B] font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Languages, GraduationCap, Stethoscope } from "lucide-react";
import { DOCTORS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the expert dental team at SmileCraft Dental — Dr. Aryan Mehta, Dr. Priya Sharma, and Dr. Rohan Das. Specialists in cosmetic dentistry, orthodontics, and implantology.",
  openGraph: {
    title: "Our Doctors | SmileCraft Dental",
    description: "Meet our specialist dental team in Jaipur.",
    url: "https://smilecraftdental.com/doctors",
  },
};

const gradients = [
  "from-[#0B6E4F] to-[#12B886]",
  "from-[#1A94E0] to-[#0B6E4F]",
  "from-[#0D1B2A] to-[#1A94E0]",
];

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-[#0B6E4F]/10 text-[#0B6E4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Expert Team
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D1B2A] mb-6">
            Meet Our Doctors
          </h1>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto">
            Each specialist brings postgraduate qualifications, hands-on experience, and a passion for transforming smiles.
          </p>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {DOCTORS.map((doctor, i) => (
            <div
              key={doctor.id}
              id={doctor.id}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 scroll-mt-24"
            >
              {/* Avatar card */}
              <div className={`rounded-2xl bg-gradient-to-br ${gradients[i]} p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-[#0B6E4F]/20`}>
                <div className="w-24 h-24 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center mb-4">
                  <span className="font-heading font-bold text-3xl text-white">{doctor.initials}</span>
                </div>
                <h2 className="font-heading font-bold text-xl text-white">{doctor.name}</h2>
                <p className="text-white/80 text-sm mt-1">{doctor.title}</p>
                <div className="mt-4 bg-white/20 rounded-full px-3 py-1">
                  <span className="text-white text-xs font-medium">{doctor.experience} experience</span>
                </div>
              </div>

              {/* Info */}
              <div className="md:col-span-2 space-y-5">
                <div>
                  <Badge className="bg-[#0B6E4F]/10 text-[#0B6E4F] border-0 mb-3">
                    {doctor.specialty}
                  </Badge>
                  <p className="text-[#64748B] leading-relaxed text-sm">{doctor.bio}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#F8FAFC] rounded-xl p-4 flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-[#0B6E4F] mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B6E4F] uppercase tracking-wider mb-1">Education</p>
                      <p className="text-sm text-[#0D1B2A]">{doctor.education}</p>
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] rounded-xl p-4 flex items-start gap-3">
                    <Users className="w-5 h-5 text-[#0B6E4F] mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B6E4F] uppercase tracking-wider mb-1">Patients Treated</p>
                      <p className="text-sm text-[#0D1B2A] font-semibold">{doctor.patientCount}</p>
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] rounded-xl p-4 flex items-start gap-3">
                    <Languages className="w-5 h-5 text-[#0B6E4F] mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B6E4F] uppercase tracking-wider mb-1">Languages</p>
                      <p className="text-sm text-[#0D1B2A]">{doctor.languages.join(", ")}</p>
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] rounded-xl p-4 flex items-start gap-3">
                    <Stethoscope className="w-5 h-5 text-[#0B6E4F] mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B6E4F] uppercase tracking-wider mb-1">Specialty</p>
                      <p className="text-sm text-[#0D1B2A]">{doctor.specialty}</p>
                    </div>
                  </div>
                </div>

                <Button
                  asChild
                  className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold"
                >
                  <Link href={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}>
                    Book with {doctor.name.split(" ")[1]}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-2xl font-bold text-[#0D1B2A] mb-3">
            Not Sure Which Doctor to See?
          </h2>
          <p className="text-[#64748B] mb-6">
            Book a general consultation and our team will direct you to the right specialist.
          </p>
          <Button asChild size="lg" className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold px-8">
            <Link href="/book-appointment">Book Appointment</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price?: string;
  duration?: string;
  whatToExpect?: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experience: string;
  education: string;
  image: string;
  bio: string;
  patientCount: string;
  languages: string[];
  initials: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  treatment: string;
  date: string;
  avatar?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "treatments" | "pricing" | "emergency";
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
  numericValue: number;
  suffix: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface AppointmentForm {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  treatment: string;
  notes: string;
}

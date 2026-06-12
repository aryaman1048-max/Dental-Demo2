import type { Service, Doctor, Testimonial, FAQItem, Stat, NavLink } from "@/types";

export const CLINIC_INFO = {
  name: "SmileCraft Dental",
  tagline: "Where Beautiful Smiles Begin",
  address: "B-204, Vaishali Nagar, Jaipur, Rajasthan 302021",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@smilecraftdental.com",
  hours: "Mon–Sat: 10AM–9PM, Sun: 10AM–2PM",
  founded: "2010",
  website: "https://smilecraftdental.com",
  geo: { lat: 26.9124, lng: 75.7873 },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: Service[] = [
  {
    id: "dental-implants",
    title: "Dental Implants",
    icon: "Zap",
    description:
      "Permanent tooth replacement solutions that look, feel, and function just like your natural teeth.",
    features: [
      "Titanium root-grade implants",
      "Same-day consultations",
      "10-year guarantee",
    ],
    price: "Starting ₹25,000",
    duration: "1–3 appointments",
    whatToExpect:
      "We begin with a 3D scan and consultation. The implant is placed under local anaesthesia. After osseointegration (2–4 months), a custom crown is fitted for a natural look.",
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    icon: "Sparkles",
    description:
      "Professional-grade whitening treatments that brighten your smile by up to 8 shades in a single visit.",
    features: [
      "Zoom whitening technology",
      "Safe for enamel",
      "Instant visible results",
    ],
    price: "Starting ₹6,000",
    duration: "60–90 minutes",
    whatToExpect:
      "Our in-chair whitening uses LED-activated gel for maximum brightness. We also offer take-home kits with custom trays for gradual whitening at your convenience.",
  },
  {
    id: "clear-aligners",
    title: "Invisalign / Clear Aligners",
    icon: "Smile",
    description:
      "Straighten your teeth discreetly with removable, nearly invisible aligners — no metal brackets or wires.",
    features: [
      "3D smile simulation upfront",
      "Removable for eating & brushing",
      "Bi-weekly check-ins",
    ],
    price: "Starting ₹55,000",
    duration: "6–18 months",
    whatToExpect:
      "A digital scan creates your personal aligner series. You wear each set for 1–2 weeks, progressing toward your ideal smile. Appointments are minimal and comfortable.",
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    icon: "Shield",
    description:
      "Painless root canal therapy using rotary endodontics to save your natural tooth from extraction.",
    features: [
      "Single-sitting RCT available",
      "100% pain-free procedure",
      "Bio-ceramic sealers used",
    ],
    price: "Starting ₹4,500",
    duration: "1–2 appointments",
    whatToExpect:
      "The infected pulp is removed, the canal cleaned and shaped, then sealed with biocompatible material. Modern anaesthesia ensures zero discomfort throughout.",
  },
  {
    id: "crowns-bridges",
    title: "Dental Crowns & Bridges",
    icon: "Crown",
    description:
      "Restore damaged or missing teeth with custom-crafted porcelain crowns and bridges that blend seamlessly.",
    features: [
      "Zirconia & porcelain options",
      "CAD/CAM precision milling",
      "Colour-matched to your smile",
    ],
    price: "Starting ₹8,000",
    duration: "2 appointments",
    whatToExpect:
      "Impressions or digital scans are taken, and a temporary crown placed. Your permanent restoration is milled for a perfect fit and cemented at the second visit.",
  },
  {
    id: "kids-dentistry",
    title: "Kids' Dentistry",
    icon: "Heart",
    description:
      "Gentle, fun, and fear-free dental care designed especially for children from their very first tooth.",
    features: [
      "Child-friendly environment",
      "Fluoride & sealant treatments",
      "Behaviour guidance techniques",
    ],
    price: "Starting ₹500",
    duration: "30–45 minutes",
    whatToExpect:
      "Our paediatric team creates a positive experience with a colourful clinic, gentle explanations, and rewards. We focus on prevention and building healthy habits early.",
  },
  {
    id: "smile-makeover",
    title: "Smile Makeover",
    icon: "Stars",
    description:
      "A fully personalised combination of cosmetic procedures to transform your smile completely.",
    features: [
      "Digital smile design preview",
      "Combines whitening, veneers & aligners",
      "Finance plans available",
    ],
    price: "Custom quote",
    duration: "Varies by plan",
    whatToExpect:
      "We photograph and analyse your smile, then design your transformation digitally so you approve it before treatment begins. Results are dramatic and long-lasting.",
  },
  {
    id: "emergency-dental",
    title: "Emergency Dental Care",
    icon: "AlertCircle",
    description:
      "Same-day emergency appointments for toothaches, broken teeth, knocked-out teeth, and severe pain.",
    features: [
      "Same-day appointments",
      "Available 6 days a week",
      "Rapid pain relief focus",
    ],
    price: "Starting ₹300",
    duration: "As needed",
    whatToExpect:
      "Call us or walk in — we keep emergency slots open every day. Our team will assess, relieve pain, and discuss a treatment plan. No referral needed.",
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: "aryan-mehta",
    name: "Dr. Aryan Mehta",
    title: "Chief Dental Surgeon",
    specialty: "General & Cosmetic Dentistry",
    experience: "12 Years",
    education: "BDS – RUHS Jaipur | MDS – Manipal University",
    image: "",
    initials: "AM",
    bio: "Dr. Aryan Mehta founded SmileCraft Dental with a vision to bring world-class dental care to Jaipur. With over 12 years of clinical experience, he specialises in comprehensive smile makeovers, full-mouth rehabilitation, and minimally invasive cosmetic dentistry. He has trained at leading centres in Singapore and the UK, and is a member of the Indian Dental Association (IDA).",
    patientCount: "4,200+",
    languages: ["Hindi", "English"],
  },
  {
    id: "priya-sharma",
    name: "Dr. Priya Sharma",
    title: "Senior Orthodontist",
    specialty: "Orthodontics & Clear Aligners",
    experience: "8 Years",
    education: "BDS – RUHS Jaipur | MDS Orthodontics – KLE University",
    image: "",
    initials: "PS",
    bio: "Dr. Priya Sharma is a highly sought-after orthodontist known for her meticulous attention to detail and compassionate approach. She is a certified Invisalign provider with over 500 aligner cases completed. Her expertise spans traditional braces, self-ligating systems, and lingual orthodontics. She regularly presents at national dental conferences.",
    patientCount: "1,800+",
    languages: ["Hindi", "English", "Marwadi"],
  },
  {
    id: "rohan-das",
    name: "Dr. Rohan Das",
    title: "Implantologist & Oral Surgeon",
    specialty: "Dental Implants & Oral Surgery",
    experience: "10 Years",
    education: "BDS – Rajasthan University | Fellowship in Implantology – ICOI",
    image: "",
    initials: "RD",
    bio: "Dr. Rohan Das is a Fellow of the International Congress of Oral Implantologists (ICOI) and one of Jaipur's most experienced implantologists. He has placed over 1,000 implants and is skilled in complex cases including bone grafting and sinus lifts. He brings precision and artistry to every restoration, ensuring results that are both functional and aesthetically superior.",
    patientCount: "2,100+",
    languages: ["Hindi", "English", "Bengali"],
  },
];

export const STATS: Stat[] = [
  {
    value: "5000+",
    label: "Patients Treated",
    icon: "Users",
    numericValue: 5000,
    suffix: "+",
  },
  {
    value: "15+",
    label: "Years Experience",
    icon: "Award",
    numericValue: 15,
    suffix: "+",
  },
  {
    value: "4.9★",
    label: "Google Rating",
    icon: "Star",
    numericValue: 4.9,
    suffix: "★",
  },
  {
    value: "98%",
    label: "Success Rate",
    icon: "TrendingUp",
    numericValue: 98,
    suffix: "%",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rahul Agarwal",
    rating: 5,
    review:
      "I had been avoiding the dentist for years due to fear, but the team at SmileCraft completely changed that. My root canal was absolutely painless. Dr. Mehta explained every step and the staff was incredibly warm. I now look forward to my check-ups!",
    treatment: "Root Canal Treatment",
    date: "March 2025",
  },
  {
    id: "2",
    name: "Sneha Kulkarni",
    rating: 5,
    review:
      "Dr. Priya is a magician with aligners! I was sceptical about Invisalign but 14 months later my smile is completely transformed. The digital preview she showed me before starting was exactly what I ended up with. Highly recommend!",
    treatment: "Invisalign Clear Aligners",
    date: "January 2025",
  },
  {
    id: "3",
    name: "Vikram Singh Rathore",
    rating: 5,
    review:
      "Got two dental implants placed by Dr. Rohan Das. The procedure was smooth, recovery was faster than I expected, and the crowns look identical to my real teeth. Best investment I have made in my health. Five stars without hesitation.",
    treatment: "Dental Implants",
    date: "February 2025",
  },
  {
    id: "4",
    name: "Kavya Nair",
    rating: 5,
    review:
      "My daughter is 6 years old and used to cry every time we mentioned the dentist. After one visit to SmileCraft's kids' section, she actually asks to go back! The colouring area and the gentle approach from the team made all the difference.",
    treatment: "Kids' Dentistry",
    date: "April 2025",
  },
  {
    id: "5",
    name: "Amit Bansal",
    rating: 5,
    review:
      "The smile makeover package was worth every rupee. Teeth whitening, two veneers and clean-up — done over three visits. People at work keep asking if I got a new haircut because something looks different. The confidence boost is real!",
    treatment: "Smile Makeover",
    date: "December 2024",
  },
  {
    id: "6",
    name: "Pooja Joshi",
    rating: 5,
    review:
      "Had a dental emergency on a Sunday afternoon — chipped a tooth badly at lunch. Called SmileCraft, and they had me in within the hour. Dr. Mehta repaired it beautifully. I cannot even tell which tooth it was. Exceptional service!",
    treatment: "Emergency Dental Care",
    date: "May 2025",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "1",
    question: "Are dental procedures at SmileCraft painful?",
    answer:
      "We prioritise patient comfort above everything. All procedures involving any potential discomfort are performed under effective local anaesthesia. We also offer topical numbing gel before injections, so even the anaesthetic administration is comfortable. The vast majority of our patients are surprised by how painless modern dentistry is.",
    category: "general",
  },
  {
    id: "2",
    question: "How much do dental implants cost in Jaipur?",
    answer:
      "At SmileCraft Dental, single-tooth implants start from ₹25,000 (including implant, abutment, and crown). The final cost depends on the implant brand, any additional procedures like bone grafting, and the type of crown chosen. We offer 0% EMI plans over 6–12 months to make implants accessible. A personalised quote is provided during your free consultation.",
    category: "pricing",
  },
  {
    id: "3",
    question: "How long does a root canal treatment take?",
    answer:
      "Many root canal treatments at SmileCraft can be completed in a single sitting of 60–90 minutes using modern rotary endodontic instruments. Complex cases with curved canals may require a second appointment. After the RCT, a crown is recommended to protect the tooth, which takes an additional 1–2 visits.",
    category: "treatments",
  },
  {
    id: "4",
    question: "What is the right age to start orthodontic treatment (braces)?",
    answer:
      "The ideal age for braces is typically 11–14 years when most permanent teeth have erupted and the jaw is still developing. However, adults of any age can benefit from orthodontic treatment. We offer children's orthodontic assessments from age 7 to catch issues early. Clear aligners like Invisalign are particularly popular among adult patients.",
    category: "treatments",
  },
  {
    id: "5",
    question: "Is teeth whitening safe for my enamel?",
    answer:
      "Yes — professional teeth whitening at SmileCraft uses clinically tested, dentist-grade peroxide gels at safe concentrations. Unlike over-the-counter products, we perform a thorough check of your enamel and gum health before treatment. Temporary sensitivity may occur for 24–48 hours, which we manage with desensitising toothpaste provided after your session.",
    category: "treatments",
  },
  {
    id: "6",
    question: "When should my child have their first dental visit?",
    answer:
      "We recommend the first dental visit within 6 months of the first tooth erupting, or by the child's first birthday — whichever comes first. Early visits are relaxed and educational rather than clinical, focused on familiarising your child with the dental environment and guiding parents on cleaning techniques and diet for healthy teeth.",
    category: "general",
  },
  {
    id: "7",
    question: "What should I do in a dental emergency?",
    answer:
      "Call us immediately at +91 98765 43210 — we reserve same-day slots for emergencies. For a knocked-out permanent tooth: pick it up by the crown (not root), rinse gently without scrubbing, and keep it moist in milk or saline. Get to us within an hour for the best chance of re-implantation. Do NOT take aspirin for dental pain as it can increase bleeding.",
    category: "emergency",
  },
  {
    id: "8",
    question: "Does SmileCraft accept dental insurance or cashless treatment?",
    answer:
      "We are empanelled with several corporate insurance providers and accept cashless treatment for eligible plans. We also accept all major debit/credit cards, UPI, and net banking. For larger treatments like implants or aligners, we partner with leading finance companies to offer 0% EMI options. Please bring your insurance card on your first visit and we will verify coverage for you.",
    category: "pricing",
  },
];

export const TREATMENTS_LIST = [
  "Dental Check-up",
  "Teeth Cleaning",
  "Root Canal",
  "Dental Implants",
  "Teeth Whitening",
  "Braces & Aligners",
  "Dental Crown",
  "Wisdom Tooth Removal",
  "Kids' Dentistry",
  "Emergency Dental Care",
  "Other",
];

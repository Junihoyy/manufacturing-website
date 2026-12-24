export interface StatItem {
  value: string;
  label: string;
}

export interface AboutFeature {
  title: string;
  description: string;
  icon: "robot" | "verified";
}

export interface CapabilityItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface IndustryItem {
  title: string;
  description: string;
  icon:
    | "automotive"
    | "heavy"
    | "energy"
    | "oem"
    | "construction"
    | "equipment";
}

export const CONTACT_INFO = {
  phone: "0813 9909 6871",
  phoneHref: "tel:081399096871",
  quotePhone: "+62 956 765 432",
  quotePhoneHref: "tel:+62956765432",
  email: "industrak@gmail.com",
  emailHref: "mailto:industrak@gmail.com",
  location: "Bekasi, Jawa Barat",
} as const;

export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "/contact",
    icon: "/images/icons/icon-instagram.svg",
  },
  {
    name: "Facebook",
    href: "/contact",
    icon: "/images/icons/icon-facebook.svg",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/6281399096871",
    icon: "/images/icons/icon-whatsapp.svg",
  },
  {
    name: "Email",
    href: "mailto:industrak@gmail.com",
    icon: "/images/icons/icon-email-circle.svg",
  },
] as const;

export const STATS: StatItem[] = [
  { value: "120+", label: "Manufacturing Projects" },
  { value: "10+", label: "Industry Experience" },
  { value: "500K+", label: "Production Capacity" },
  { value: "99%", label: "Quality Assurance" },
];

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    title: "Precision Engineering",
    description:
      "Engineered processes designed to achieve high accuracy and consistent results.",
    icon: "robot",
  },
  {
    title: "Quality Assurance",
    description:
      "Strict inspection and quality control aligned with international standards.",
    icon: "verified",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Precision Machining",
    description:
      "High-accuracy machining processes designed to meet strict industrial tolerances and specifications.",
    image: "/images/capability-machining.png",
    imageAlt: "CNC milling spindle performing precision metal machining",
    href: "/services#precision-machining",
  },
  {
    title: "Custom Manufacturing",
    description:
      "Tailored manufacturing solutions developed to match specific project and production requirements.",
    image: "/images/capability-custom.png",
    imageAlt: "Engineers inspecting custom machined metal components",
    href: "/services#custom-manufacturing",
  },
  {
    title: "Production Assembly",
    description:
      "Efficient assembly processes ensuring consistency, reliability, and scalable production output.",
    image: "/images/capability-assembly.png",
    imageAlt: "Factory technicians assembling equipment along a production line",
    href: "/services#production-assembly",
  },
  {
    title: "Quality Inspection",
    description:
      "Comprehensive inspection and testing to ensure every product meets defined quality standards.",
    image: "/images/capability-inspection.png",
    imageAlt: "Inspector measuring a precision part with digital calipers",
    href: "/services#quality-inspection",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "STEP 1",
    title: "Consultation\n& Briefing",
    description:
      "The client communicates project objectives, specifications, budget, and timeline. This step ensures both parties have a clear understanding of the requirements.",
    highlighted: true,
  },
  {
    step: "STEP 2",
    title: "Proposal\n& Agreement",
    description:
      "The service provider presents a quotation, scope of work, and timeline. Once terms are agreed, a formal contract is signed to secure commitment.",
  },
  {
    step: "STEP 3",
    title: "Production &\nQuality Assurance",
    description:
      "Design is finalized, materials are procured, and production is executed. Before delivery, products undergo strict quality checks to meet agreed standards.",
  },
  {
    step: "STEP 4",
    title: "Delivery\n& Handover",
    description:
      "The finished product is delivered (and installed if necessary). The client reviews the outcome, signs the acceptance report, and completes final payment.",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    title: "Automotive",
    description:
      "Shafts, housings, and brackets for vehicle and component production lines.",
    icon: "automotive",
  },
  {
    title: "Heavy Industry",
    description:
      "Replacement parts and welded structures for heavy-duty machinery.",
    icon: "heavy",
  },
  {
    title: "Energy & Utilities",
    description:
      "Flanges, couplings, and pump components for plant maintenance.",
    icon: "energy",
  },
  {
    title: "Manufacturing OEM",
    description:
      "Repeat-batch components and sub-assemblies built to your drawings.",
    icon: "oem",
  },
  {
    title: "Construction",
    description:
      "Fabricated brackets, frames, and fittings for project sites.",
    icon: "construction",
  },
  {
    title: "Industrial Equipment",
    description:
      "Machine bases, rollers, and assemblies for equipment builders.",
    icon: "equipment",
  },
];

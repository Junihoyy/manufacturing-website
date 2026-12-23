export interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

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
  location: "Jakarta, Jawa Barat",
} as const;

export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "#contact",
    icon: "/images/icons/icon-instagram.svg",
  },
  {
    name: "Facebook",
    href: "#contact",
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

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", isActive: true },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#process" },
  { label: "Contact Us", href: "#contact" },
];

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
    href: "#contact",
  },
  {
    title: "Custom Manufacturing",
    description:
      "Tailored manufacturing solutions developed to match specific project and production requirements.",
    image: "/images/capability-custom.png",
    imageAlt: "Engineers inspecting custom machined metal components",
    href: "#contact",
  },
  {
    title: "Production Assembly",
    description:
      "Efficient assembly processes ensuring consistency, reliability, and scalable production output and good.",
    image: "/images/capability-assembly.png",
    imageAlt: "Factory technicians assembling equipment along a production line",
    href: "#contact",
  },
  {
    title: "Quality Inspection",
    description:
      "Comprehensive inspection and testing to ensure every product meets defined quality standards and good.",
    image: "/images/capability-inspection.png",
    imageAlt: "Inspector measuring a precision part with digital calipers",
    href: "#contact",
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
      "Manufacturing precision components and assemblies for automotive production systems.",
    icon: "automotive",
  },
  {
    title: "Heavy Industry",
    description:
      "Manufacturing precision components and assemblies for automotive production systems.",
    icon: "heavy",
  },
  {
    title: "Energy & Utilities",
    description:
      "Manufacturing precision components and assemblies for automotive production systems.",
    icon: "energy",
  },
  {
    title: "Manufacturing OEM",
    description:
      "Manufacturing precision components and assemblies for automotive production systems.",
    icon: "oem",
  },
  {
    title: "Construction",
    description:
      "Manufacturing precision components and assemblies for automotive production systems.",
    icon: "construction",
  },
  {
    title: "Industrial Equipment",
    description:
      "Manufacturing precision components and assemblies for automotive production systems.",
    icon: "equipment",
  },
];

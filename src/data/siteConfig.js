/**
 * Centralized site content & contact configuration.
 * Update phone numbers, email, specs, or add Gujarati translations here in one place.
 */

export const SITE = {
  brandName: "Ashirwad Invisible",
  tagline: "Safety without compromising the view.",
  logo: "/assets/logo.png",

  primaryPhone: {
    display: "+91 97257 47463",
    short: "97257 47463",
    tel: "tel:+919725747463",
    whatsappDigits: "919725747463",
  },

  secondaryPhone: {
    display: "+91 93272 72122",
    tel: "tel:+919327272122",
  },

  email: "example123@gmail.com",

  instagram: {
    url: "https://www.instagram.com/ashirwadinvisible/",
  },
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE.primaryPhone.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    "Hello Ashirwad Invisible, I visited your website and would like to inquire about installation for my home.",
  invisibleGrill:
    "Hello Ashirwad Invisible, I visited your website and want to inquire about Balcony Invisible Grill fitting for my home.",
  mosquitoNet:
    "Hello Ashirwad Invisible, I visited your website and want to inquire about Window Mosquito Nets for my home.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Features", href: "/features" },
  { label: "Contact", href: "/contact" },
];

export const STATS = [
  { value: "5+", label: "Years Experience" },
  { value: "5,000+", label: "Happy Clients" },
  { value: "SS 316", label: "Stainless Steel Grade" },
  { value: "2 Cities", label: "Surat & Vadodara" },
];

export const COMPARISON = {
  traditional: {
    title: "Traditional Iron Grills",
    points: [
      "Heavy bars block outside view and fresh airflow",
      "Spoils clean exterior and balcony aesthetics",
      "Prone to rusting, dust buildup, and repainting",
    ],
  },
  invisible: {
    title: "Ashirwad Invisible Grills",
    points: [
      "Unobstructed panoramic view with slim 2 mm cables",
      "Maintains clean, modern exterior architecture",
      "Rust-proof SS 316 steel with zero repainting needed",
    ],
  },
};

export const SERVICES = [
  {
    id: "balcony-grill",
    number: "01",
    tag: "Balcony Safety",
    title: "Balcony Invisible Grill Fitting",
    description:
      "Strong steel wires neatly fitted on your balcony. Keeps kids and pets safe while keeping your view clear and open.",
    image: "/assets/hero-balcony.jpg",
    imageAlt: "High-tensile balcony invisible grill cable installation",
    imageClass: "object-[62%_38%] scale-[1.18] group-hover:scale-[1.22]",
    specs: [
      { label: "Material", value: "SS 316 Grade" },
      { label: "Cable Size", value: "2 mm" },
      { label: "Ideal For", value: "Flats, Apartments & Homes" },
      { label: "Finish", value: "Anti-Rust & Sleek" },
    ],
    ctaLabel: "Inquire for Balcony Grills",
    whatsappMessage: WHATSAPP_MESSAGES.invisibleGrill,
  },
  {
    id: "mosquito-net",
    number: "02",
    tag: "Mosquito Protection",
    title: "Window Mosquito Net Fitting",
    description:
      "Neat, fine-mesh nets fitted to your windows. Keeps mosquitoes out while letting fresh air and sunlight in.",
    image: "/assets/mosquito-net.jpg",
    imageAlt: "Modern sliding apartment window fitted with sleek mosquito mesh net",
    imageClass: "object-center group-hover:scale-[1.03]",
    specs: [
      { label: "Application", value: "Apartment Windows" },
      { label: "Visibility", value: "Minimal Mesh Impact" },
      { label: "Ventilation", value: "Full Natural Airflow" },
      { label: "Care", value: "Low Maintenance" },
    ],
    ctaLabel: "Inquire for Mosquito Nets",
    whatsappMessage: WHATSAPP_MESSAGES.mosquitoNet,
  },
];

export const FEATURES = [
  {
    icon: "shield",
    title: "Strong Steel Wires",
    description: "SS 316 wires built for daily strength.",
  },
  {
    icon: "eye",
    title: "Unblocked View",
    description: "Slim cables keep your outside view clear.",
  },
  {
    icon: "wrench",
    title: "Secure Installation",
    description: "Neat, strong fitting on balconies and windows.",
  },
  {
    icon: "home",
    title: "Everyday Safety",
    description: "Keeps kids, pets, and family safe at home.",
  },
  {
    icon: "sparkle",
    title: "Zero Maintenance",
    description: "No painting needed and very easy to clean.",
  },
  {
    icon: "drop",
    title: "Anti-Bird & Anti-Rust",
    description: "Keeps pigeons out and never rusts.",
  },
  {
    icon: "architecture",
    title: "Modern Look",
    description: "Blends cleanly with modern home exteriors.",
  },
  {
    icon: "airflow",
    title: "Fresh Airflow",
    description: "Cool breeze in, mosquitoes and insects out.",
  },
];

export const OFFICES = [
  {
    city: "Surat Office",
    lines: [
      "113, Sahajanand Hub, Opp. Jay Ambe School,",
      "Gadhpur Road, Sarthana Jakatnaka,",
      "Surat, Gujarat.",
    ],
    mapsUrl: "https://maps.app.goo.gl/eU1mb4xA4zPCxE9z9",
  },
  {
    city: "Vadodara Office",
    lines: [
      "G-16, SWC Hub, Vasna, Bhayli Main Road,",
      "Opp. Rajpath Complex, Bhayli,",
      "Vadodara, Gujarat.",
    ],
    mapsUrl: "https://maps.app.goo.gl/bGn63uz6JgtqzLjy6",
  },
];

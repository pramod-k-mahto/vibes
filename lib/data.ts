// Central place for editable content. Swap placeholder text, numbers,
// and image URLs here — components read from this file, not hardcoded copy.

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Boon Vibes" },
  { href: "#contact", label: "Contact" },
];

export type Service = {
  slug: string;
  name: string;
  description: string;
  icon: "waxing" | "threading" | "facial" | "haircut" | "massage";
};

export const services: Service[] = [
  {
    slug: "waxing",
    name: "Waxing",
    description: "Smooth, confident and comfortable.",
    icon: "waxing",
  },
  {
    slug: "threading",
    name: "Threading",
    description: "Precise beauty detailing with a gentle touch.",
    icon: "threading",
  },
  {
    slug: "facial",
    name: "Facial",
    description: "Refresh, restore and reveal your natural glow.",
    icon: "facial",
  },
  {
    slug: "haircut",
    name: "Haircut",
    description: "A fresh look designed around your personality.",
    icon: "haircut",
  },
  {
    slug: "massage",
    name: "Massage",
    description: "Relax your body. Reset your mind.",
    icon: "massage",
  },
];

export const whyBoonVibes = [
  {
    title: "Personalized Care",
    description: "Every experience is designed around you.",
  },
  {
    title: "Premium Experience",
    description: "A calm and welcoming environment.",
  },
  {
    title: "Beauty & Wellness",
    description: "Beauty treatments combined with relaxation.",
  },
  {
    title: "You Deserve It",
    description: "Because self-care isn't a luxury — it's time for yourself.",
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
  // Controls masonry sizing — "tall" spans two rows on desktop.
  size: "tall" | "normal";
};

// Placeholder editorial-style photography. Replace `src` with real salon
// photos when available — keep `alt` accurate for accessibility/SEO.
export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1600334129128-685c5568a7e2?auto=format&fit=crop&w=900&q=80",
    alt: "Boon Vibes salon interior",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=80",
    alt: "Client receiving a facial treatment",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
    alt: "Hair styling in progress",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=900&q=80",
    alt: "Relaxing massage session",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1616394158624-cc2b04099cf9?auto=format&fit=crop&w=900&q=80",
    alt: "Beauty and self-care details",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
    alt: "Warm, natural salon detail",
    size: "normal",
  },
];

export type Testimonial = {
  name: string;
  review: string;
  rating: number;
};

// Placeholder reviews — replace name/review with real client feedback.
export const testimonials: Testimonial[] = [
  {
    name: "[Client Name]",
    review:
      "[Client review — replace with a real testimonial about their experience at Boon Vibes.]",
    rating: 5,
  },
  {
    name: "[Client Name]",
    review:
      "[Client review — replace with a real testimonial about their experience at Boon Vibes.]",
    rating: 5,
  },
  {
    name: "[Client Name]",
    review:
      "[Client review — replace with a real testimonial about their experience at Boon Vibes.]",
    rating: 5,
  },
];

export const contactInfo = {
  address: "[Add Salon Address]",
  phone: "[Add Phone Number]",
  phoneHref: "tel:+00000000000",
  email: "[Add Email]",
  hoursWeekday: {
    label: "Sunday – Friday",
    value: "[Add Opening Hours]",
  },
  hoursSaturday: {
    label: "Saturday",
    value: "[Add Opening Hours]",
  },
  mapsEmbedSrc: "", // paste a Google Maps embed src here when available
};

export const socialLinks = {
  instagram: "#",
  facebook: "#",
  tiktok: "#",
};

export const footerServices = services.map((s) => s.name);

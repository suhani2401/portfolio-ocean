import {
  NavItem,
  Project,
  Skill,
  Experience,
  Testimonial,
  SocialLink,
} from "../types";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Bloom — Wellness App",
    description:
      "A mindfulness and wellness platform with mood tracking, guided meditations, and habit building. Designed for calm, daily rituals.",
    tags: ["React Native", "TypeScript", "Firebase", "Figma"],
    image: "🌸",
    color: "from-teal-100 to-sky-100",
    link: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Lumière — E-Commerce",
    description:
      "A luxury skincare e-commerce experience with AR try-on, subscription boxes, and a personalized routine builder.",
    tags: ["Next.js", "Shopify", "Tailwind", "Three.js"],
    image: "✨",
    color: "from-cyan-50 to-teal-100",
    link: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Verdant — Finance Dashboard",
    description:
      "A clean, data-rich personal finance dashboard with investment tracking, budget planning, and AI-powered insights.",
    tags: ["React", "D3.js", "Node.js", "PostgreSQL"],
    image: "🌿",
    color: "from-teal-50 to-sky-50",
    link: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Aura — Social Platform",
    description:
      "An aesthetic social media platform focused on art sharing, with custom feeds, community boards, and creator monetization.",
    tags: ["Vue.js", "GraphQL", "AWS", "Redis"],
    image: "🎨",
    color: "from-sky-100 to-teal-50",
    link: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Petal — Florist Booking",
    description:
      "A local florist marketplace enabling custom arrangements, subscriptions, and event planning with real-time availability.",
    tags: ["React", "Stripe", "Prisma", "Vercel"],
    image: "🌷",
    color: "from-teal-100 to-cyan-50",
    link: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Halo — Design System",
    description:
      "A comprehensive design system and component library built for scale — 80+ components with a11y, tokens, and Storybook docs.",
    tags: ["React", "Storybook", "CSS-in-JS", "Figma"],
    image: "🔮",
    color: "from-sky-100 to-teal-100",
    link: "#",
    featured: false,
  },
];

export const skills: Skill[] = [
  { name: "React & Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 92, category: "frontend" },
  { name: "Framer Motion", level: 85, category: "frontend" },
  { name: "Vue.js", level: 78, category: "frontend" },
  { name: "Node.js", level: 82, category: "backend" },
  { name: "GraphQL", level: 80, category: "backend" },
  { name: "PostgreSQL", level: 76, category: "backend" },
  { name: "Figma", level: 88, category: "design" },
  { name: "UI/UX Design", level: 85, category: "design" },
  { name: "Git & GitHub", level: 90, category: "tools" },
  { name: "AWS & Vercel", level: 75, category: "tools" },
];

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "Pastel Studio",
    period: "2022 — Present",
    description:
      "Leading frontend architecture for a SaaS design platform with 200k+ users. Driving component system, performance optimization, and design-engineering collaboration.",
    highlights: [
      "Reduced bundle size by 42% through code splitting and lazy loading",
      "Built a real-time collaborative canvas feature using WebSockets",
      "Mentored 4 junior engineers and established frontend best practices",
    ],
    logo: "🎀",
  },
  {
    id: 2,
    role: "UI Engineer",
    company: "Bloom Digital",
    period: "2020 — 2022",
    description:
      "Crafted pixel-perfect interfaces for wellness and lifestyle brands. Partnered closely with designers to create delightful, accessible web experiences.",
    highlights: [
      "Delivered 12+ client projects with an avg. 98 Lighthouse score",
      "Introduced design tokens and a shared component library",
      "Led migration from class-based to functional React components",
    ],
    logo: "🌸",
  },
  {
    id: 3,
    role: "Frontend Developer",
    company: "Nova Labs",
    period: "2018 — 2020",
    description:
      "Built consumer-facing features for a fintech startup. Focused on data visualization, responsive design, and accessibility.",
    highlights: [
      "Shipped interactive data dashboards using D3.js and Recharts",
      "Improved accessibility audit scores from 62 to 97",
      "Integrated Stripe checkout flow, increasing conversion by 18%",
    ],
    logo: "⭐",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Olivia Chen",
    role: "Product Director",
    company: "Bloom Digital",
    text: "Aria has an extraordinary eye for detail and a rare ability to translate complex design concepts into flawless code. Working with her elevated our entire product.",
    avatar: "OC",
  },
  {
    id: 2,
    name: "Luca Ferretti",
    role: "CTO",
    company: "Nova Labs",
    text: "One of the most thoughtful engineers I've worked with. She doesn't just build what's asked — she asks the right questions and builds what's truly needed.",
    avatar: "LF",
  },
  {
    id: 3,
    name: "Sophia Park",
    role: "Lead Designer",
    company: "Pastel Studio",
    text: "The rare unicorn who truly bridges design and engineering. Aria speaks both languages fluently and makes collaboration feel effortless and joyful.",
    avatar: "SP",
  },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { name: "Dribbble", href: "https://dribbble.com", icon: "dribbble" },
  { name: "Twitter", href: "https://twitter.com", icon: "twitter" },
];

export const personalInfo = {
  name: "Aria Nakamura",
  title: "Senior Frontend Engineer & UI Designer",
  tagline: "I craft beautiful, accessible web experiences that sit at the intersection of design and engineering.",
  email: "aria@arianakamura.dev",
  location: "San Francisco, CA",
  available: true,
};

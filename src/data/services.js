import {
  Monitor,
  Globe,
  Briefcase,
  Boxes,
  ShoppingCart,
  School,
  Database,
  Plug,
  Sparkles,
  MessageSquareText,
  Smartphone,
} from "lucide-react";

export const services = [
  {
    id: "desktop-apps",
    icon: Monitor,
    title: "Desktop Applications",
    description: "Reliable offline-first desktop tools built for everyday business use, even without a stable connection.",
  },
  {
    id: "web-dev",
    icon: Globe,
    title: "Web Development",
    description: "Fast, responsive websites and web apps that work well on any device, including low-bandwidth mobile connections.",
  },
  {
    id: "business-software",
    icon: Briefcase,
    title: "Business Software",
    description: "Custom software tailored to how your business actually operates, not a generic off-the-shelf template.",
  },
  {
    id: "inventory-systems",
    icon: Boxes,
    title: "Inventory Systems",
    description: "Stock tracking systems that keep counts accurate and give you a clear picture of what's moving.",
  },
  {
    id: "pos-systems",
    icon: ShoppingCart,
    title: "POS Systems",
    description: "Point-of-sale software built for real checkout counters — fast, simple, and dependable under pressure.",
  },
  {
    id: "school-management",
    icon: School,
    title: "School Management Systems",
    description: "Platforms for admins, teachers, students, and parents to manage academics in one connected place.",
  },
  {
    id: "database-design",
    icon: Database,
    title: "Database Design",
    description: "Clean, well-structured databases that keep your data consistent as your system grows.",
  },
  {
    id: "api-development",
    icon: Plug,
    title: "API Development",
    description: "REST APIs that connect your systems together cleanly, with clear documentation and sensible structure.",
  },
  {
    id: "ai-solutions",
    icon: Sparkles,
    title: "AI Solutions",
    description: "Practical AI features that remove busywork from your workflow — no gimmicks, just useful automation.",
  },
  {
    id: "consulting",
    icon: MessageSquareText,
    title: "Software Consulting",
    description: "An honest second opinion on your software plans, architecture, or technology choices before you build.",
  },
  {
    id: "mobile-apps",
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native mobile experiences extending my web and desktop work to iOS and Android.",
    comingSoon: true,
  },
];

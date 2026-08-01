import { motion } from "framer-motion";
import { Sparkles, Compass, Layers3, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import DigitalGrid from "./DigitalGrid";
import { profile } from "../data/profile";

const TRAITS = [
  { icon: Sparkles, label: "Professional", description: "Clear communication, dependable delivery." },
  { icon: Compass, label: "Curious", description: "Always exploring the next tool or technique." },
  { icon: Layers3, label: "Creative", description: "Solves problems, not just tickets." },
  { icon: GraduationCap, label: "Disciplined", description: "Committed to continuous, deliberate learning." },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <DigitalGrid className="opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="About Me" title="The developer behind the code" align="center" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {profile.bio.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {TRAITS.map(({ icon: Icon, label, description }) => (
              <div
                key={label}
                className="glass glow-border rounded-2xl p-6 transition-transform hover:-translate-y-1"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-accent">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">{label}</h3>
                <p className="mt-1.5 text-sm text-muted">{description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

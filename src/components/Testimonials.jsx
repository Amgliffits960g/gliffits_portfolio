import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What people say"
          description="Sample content shown for layout — real client feedback will replace this."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass glow-border relative rounded-2xl p-6"
            >
              {t.sample && (
                <span className="absolute right-4 top-4 rounded-full bg-secondary/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-secondary">
                  Sample
                </span>
              )}
              <Quote className="mb-3 text-accent/60" size={22} />
              <p className="text-sm leading-relaxed text-muted">{t.quote}</p>
              <div className="mt-5 border-t border-line/60 pt-4">
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

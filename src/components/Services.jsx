import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for you"
          description="From a single storefront to a multi-role management system — practical software, built to last."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, icon: Icon, title, description, comingSoon }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass glow-border relative rounded-2xl p-6"
            >
              {comingSoon && (
                <span className="absolute right-4 top-4 rounded-full bg-secondary/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-secondary">
                  Coming Soon
                </span>
              )}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-accent">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

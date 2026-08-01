import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";
import DigitalGrid from "./DigitalGrid";
import { profile } from "../data/profile";

export default function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden py-28">
      <DigitalGrid className="opacity-50" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Future Vision" title={profile.vision.heading} description={profile.vision.intro} />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.vision.goals.map((goal, i) => (
            <motion.div
              key={goal.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              className="glass glow-border rounded-2xl p-6"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-accent">
                <Rocket size={16} />
              </div>
              <h3 className="font-display text-sm font-semibold text-ink">{goal.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{goal.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

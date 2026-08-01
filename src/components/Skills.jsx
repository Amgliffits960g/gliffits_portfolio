import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import SkillChart from "./SkillChart";
import { skillCategories } from "../data/skills";

function SkillBar({ name, level, delay }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-ink/90">{name}</span>
        <span className="font-mono text-xs text-accent">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-line/70">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for"
          description="A practical toolkit for building full-stack, offline-capable business software."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: ci * 0.05 }}
                className="glass glow-border rounded-2xl p-6"
              >
                <h3 className="mb-4 font-display text-base font-semibold text-ink">{cat.title}</h3>
                <div className="space-y-4">
                  {cat.skills.map((s, i) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 0.08} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <SkillChart />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

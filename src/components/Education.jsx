import { motion } from "framer-motion";
import { GraduationCap, Download } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education, timeline } from "../data/education";
import { profile } from "../data/profile";

export default function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Education & Journey"
          title="How I got here"
          description="Formal training paired with a habit of building things end to end."
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="glass glow-border h-fit rounded-2xl p-7"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-accent">
                <GraduationCap size={22} />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">{edu.institution}</h3>
              <p className="mt-1 font-mono text-xs text-accent">{edu.period}</p>
              <p className="mt-2 text-sm font-medium text-ink/90">{edu.program}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{edu.description}</p>
              <ul className="mt-4 space-y-2">
                {edu.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <a
                href={profile.resumeUrl}
                download
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <Download size={15} /> Download full resume
              </a>
            </motion.div>
          ))}

          <div className="relative pl-8">
            <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative"
                >
                  <span className="absolute -left-[38px] top-1 h-3.5 w-3.5 rounded-full border-2 border-bg bg-accent shadow-[0_0_0_4px_rgba(6,182,212,0.15)]" />
                  <p className="font-mono text-xs tracking-widest text-accent">{item.year}</p>
                  <h4 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h4>
                  <p className="mt-1 text-sm text-muted">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

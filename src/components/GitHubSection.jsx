import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons/BrandIcons";
import { github } from "../data/socials";

export default function GitHubSection() {
  return (
    <section id="github" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass glow-border relative overflow-hidden rounded-3xl p-10 sm:p-14"
        >
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-ink">
                <GithubIcon size={24} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-ink">
                Explore my code on GitHub
              </h3>
              <p className="mt-2 max-w-md text-sm text-muted">
                Most of what I build starts in a repository. Follow along, star what&apos;s useful, or open an
                issue — I&apos;m always happy to talk shop.
              </p>
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105"
              >
                Visit My GitHub <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:min-w-[320px]">
              {github.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-line/60 bg-white/5 px-4 py-4 text-center">
                  <p className="font-display text-xl font-semibold text-accent">{stat.value}</p>
                  <p className="mt-1 text-[11px] text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

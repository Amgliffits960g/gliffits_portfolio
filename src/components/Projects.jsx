import { useMemo, useState } from "react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filters = useMemo(() => {
    const allTech = new Set();
    projects.forEach((p) => p.tech.forEach((t) => allTech.add(t)));
    return ["all", "Featured", ...Array.from(allTech)];
  }, []);

  const filtered = projects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "Featured") return p.featured;
    return p.tech.includes(filter);
  });

  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Real systems built for real businesses — most still actively evolving."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                filter === f
                  ? "bg-gradient-to-r from-primary to-accent text-white"
                  : "glass text-muted hover:text-accent"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted">No projects match this filter yet.</p>
        )}
      </div>
    </section>
  );
}

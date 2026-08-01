import SectionHeading from "./SectionHeading";
import AnimatedCounter from "./AnimatedCounter";
import { profile } from "../data/profile";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Milestones" title="Progress in numbers" />
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {profile.stats.map((stat) => (
            <AnimatedCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}

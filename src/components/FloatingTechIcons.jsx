import { motion } from "framer-motion";
import { Code2, Database, Braces, Cpu, Layers, GitBranch } from "lucide-react";

const ICONS = [
  { Icon: Code2, top: "10%", left: "6%", delay: 0 },
  { Icon: Database, top: "70%", left: "10%", delay: 0.6 },
  { Icon: Braces, top: "18%", left: "88%", delay: 1.1 },
  { Icon: Cpu, top: "78%", left: "86%", delay: 1.6 },
  { Icon: Layers, top: "42%", left: "3%", delay: 2.1 },
  { Icon: GitBranch, top: "50%", left: "93%", delay: 2.6 },
];

export default function FloatingTechIcons() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {ICONS.map(({ Icon, top, left, delay }, i) => (
        <motion.div
          key={i}
          className="glass absolute flex h-11 w-11 items-center justify-center rounded-xl text-accent/80"
          style={{ top, left }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon size={18} />
        </motion.div>
      ))}
    </div>
  );
}

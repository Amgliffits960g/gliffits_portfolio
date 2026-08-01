import { useEffect, useState } from "react";

const LINES = [
  { prompt: "$", text: "whoami" },
  { prompt: ">", text: "Amponsah Gliffits — Software Developer" },
  { prompt: "$", text: "cat focus.txt" },
  { prompt: ">", text: "Web · Desktop · AI-assisted business software" },
  { prompt: "$", text: "status --current" },
  { prompt: ">", text: "Building at Gliffits Tech Hub, Kumasi, Ghana" },
];

export default function TerminalWindow() {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= LINES.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), 550);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div className="glass w-full max-w-md overflow-hidden rounded-xl shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-line/60 bg-white/5 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 font-mono text-[11px] text-muted">gliffits@dev: ~</span>
      </div>
      <div className="min-h-[190px] space-y-1.5 px-4 py-4 font-mono text-[13px] leading-relaxed">
        {LINES.slice(0, shown).map((line, i) => (
          <p key={i} className={line.prompt === "$" ? "text-accent" : "text-ink/90"}>
            <span className="mr-2 text-muted">{line.prompt}</span>
            {line.text}
          </p>
        ))}
        <span className="inline-block h-4 w-2 animate-blink bg-accent align-middle" />
      </div>
    </div>
  );
}

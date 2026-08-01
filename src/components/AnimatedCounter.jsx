import { useCountUp } from "../hooks/useCountUp";

export default function AnimatedCounter({ value, suffix = "", label }) {
  const { value: animated, ref } = useCountUp(value);

  return (
    <div ref={ref} className="glass glow-border rounded-2xl px-6 py-8 text-center">
      <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">
        {animated}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}

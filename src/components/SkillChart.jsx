import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { skillRadar } from "../data/skills";

export default function SkillChart() {
  return (
    <div className="glass glow-border rounded-2xl p-6">
      <h3 className="mb-1 font-display text-lg font-semibold text-ink">Skill Overview</h3>
      <p className="mb-4 text-sm text-muted">Average proficiency by category</p>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={skillRadar} outerRadius="75%">
            <PolarGrid stroke="#1F2937" />
            <PolarAngleAxis dataKey="category" tick={{ fill: "#94A3B8", fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Proficiency"
              dataKey="value"
              stroke="#06B6D4"
              fill="#7C3AED"
              fillOpacity={0.45}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

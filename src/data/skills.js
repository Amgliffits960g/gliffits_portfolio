export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 88 },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML5", level: 92 },
      { name: "CSS3", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "React", level: 85 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Flask", level: 85 },
      { name: "Django", level: 65 },
    ],
  },
  {
    id: "database",
    title: "Database",
    skills: [
      { name: "MySQL", level: 80 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "Vite", level: 82 },
    ],
  },
  {
    id: "concepts",
    title: "Concepts",
    skills: [
      { name: "Responsive Web Design", level: 90 },
      { name: "REST APIs", level: 84 },
      { name: "Desktop App Development", level: 78 },
      { name: "AI Integration", level: 65 },
      { name: "UI/UX Design", level: 80 },
      { name: "Problem Solving", level: 92 },
    ],
  },
];

// Flattened radar/summary data for chart components
export const skillRadar = skillCategories.map((cat) => ({
  category: cat.title,
  value: Math.round(cat.skills.reduce((sum, s) => sum + s.level, 0) / cat.skills.length),
}));

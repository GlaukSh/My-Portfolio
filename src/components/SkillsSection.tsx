import { useEffect, useRef, useState } from "react";

interface Skill {
  name: string;
  // level: number;
  color: string;
}

const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js",color: "hsl(199 89% 48%)" },
      { name: "TypeScript", color: "hsl(217 91% 60%)" },
      { name: "Tailwind CSS",color: "hsl(199 89% 48%)" },
      { name: "JavaScript",color: "hsl(199 89% 48%)" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js",color: "hsl(199 89% 48%)" },
      { name: "Python / Django",color: "hsl(217 91% 60%)" },
      { name: "PostgreSQL",color: "hsl(263 70% 58%)" },
      { name: "MySQL",color: "hsl(199 89% 48%)" },
      { name: "PHP",color: "hsl(199 89% 48%)" },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Docker",color: "hsl(217 91% 60%)" },
      { name: "Azure",color: "hsl(199 89% 48%)" },
      { name: "Git / GitHub",color: "hsl(199 89% 48%)" },
    ],
  },
];

const SkillBar = ({ skill }: { skill: Skill }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground">{skill.name}</span>
        {/* <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span> */}
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `100%` : "0%",
            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
            boxShadow: animated ? `0 0 12px ${skill.color}66` : "none",
          }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => (
  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
    {skillGroups.map((group) => (
      <div key={group.title} className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
          {group.title}
        </h3>
        <div className="space-y-3">
          {group.skills.map((skill) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default SkillsSection;
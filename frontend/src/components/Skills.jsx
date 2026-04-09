import { useRef } from 'react';
import { useInView } from 'framer-motion';
import ScrollReveal from './bits/ScrollReveal';
import GradientText from './bits/GradientText';
import SpotlightCard from './bits/SpotlightCard';

const SKILL_GROUPS = [
  {
    title: 'Languages',
    color: '#00d4aa',
    skills: [
      { name: 'Python', level: 92 },
      { name: 'JavaScript', level: 78 },
      { name: 'SQL', level: 88 },
      { name: 'Java', level: 65 },
      { name: 'HTML / CSS', level: 80 },
    ],
  },
  {
    title: 'Frameworks',
    color: '#7b61ff',
    skills: [
      { name: 'FastAPI', level: 90 },
      { name: 'Flask', level: 88 },
      { name: 'React', level: 72 },
      { name: 'TailwindCSS', level: 75 },
      { name: 'Android SDK', level: 60 },
    ],
  },
  {
    title: 'AI / ML',
    color: '#ff6b6b',
    skills: [
      { name: 'Google Gemini', level: 90 },
      { name: 'Prompt Engineering', level: 88 },
      { name: 'NLP / NLU', level: 82 },
      { name: 'Multi-LLM Orchestration', level: 80 },
      { name: 'YOLOv8', level: 55 },
    ],
  },
  {
    title: 'Data & Infra',
    color: '#ffa726',
    skills: [
      { name: 'MySQL', level: 88 },
      { name: 'Vertica', level: 78 },
      { name: 'Hive / Spark', level: 70 },
      { name: 'WebSockets', level: 75 },
      { name: 'Google Cloud', level: 70 },
    ],
  },
];

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-text font-medium">{name}</span>
        <span className="text-xs font-mono text-text-dim group-hover:text-text-muted transition-colors">
          {level}%
        </span>
      </div>
      <div className="h-[3px] bg-border rounded-full overflow-hidden">
        <div
          className="h-full rounded-full skill-bar-fill"
          style={{
            width: isInView ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-accent font-mono text-sm">04</span>
            <div className="w-12 h-[1px] bg-accent" />
            <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
              Capabilities
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-16">
            Technical <GradientText from="#7b61ff" via="#00d4aa" to="#7b61ff">Arsenal</GradientText>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, gi) => (
            <ScrollReveal key={group.title} delay={0.15 + gi * 0.08}>
              <SpotlightCard
                spotlightColor={`${group.color}10`}
                hoverBorderColor={`${group.color}30`}
              >
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: group.color }}
                    />
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {group.title}
                    </h3>
                  </div>
                  <div className="space-y-5">
                    {group.skills.map((skill, si) => (
                      <SkillBar
                        key={skill.name}
                        {...skill}
                        color={group.color}
                        delay={200 + si * 100}
                      />
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <div className="gradient-line mt-32 max-w-[1400px] mx-auto" />
    </section>
  );
}

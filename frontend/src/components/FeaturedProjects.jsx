import { Link } from 'react-router-dom';
import ScrollReveal from './bits/ScrollReveal';
import GradientText from './bits/GradientText';
import Magnet from './bits/Magnet';
import ProjectCard from './ProjectCard';

const PROJECTS = [
  {
    id: 'nlp-analytics-platform',
    title: 'NLP Analytics Platform',
    subtitle: 'Enterprise Natural Language to SQL Engine',
    tags: ['AI Engineering', 'Full-Stack', 'Data Platform'],
    year: '2025 - Present',
    description:
      'An enterprise-grade conversational analytics platform that lets business users query distributed databases using natural language. Supports Vertica, Hive, and MySQL with multi-LLM orchestration across Gemini, Grok, and Ollama.',
    color: '#00d4aa',
  },
  {
    id: 'ai-interview-system',
    title: 'AI Interview System',
    subtitle: 'Voice-Powered HR Interview Platform',
    tags: ['AI/ML', 'Full-Stack', 'Voice Tech'],
    year: '2025 - Present',
    description:
      'A full-stack AI interview platform that conducts real-time voice interviews in 9 Indian languages, evaluates candidate responses using Gemini, and includes proctoring with YOLOv8 object detection.',
    color: '#7b61ff',
  },
  {
    id: 'pri-ill-email-service',
    title: 'PRI/ILL Email Service',
    subtitle: 'Automated Telecom Complaint System',
    tags: ['Backend', 'Automation', 'DevOps'],
    year: '2025',
    description:
      'An automated incident response system that detects telecom service outages via PagerDuty webhooks, identifies affected vendors from a MySQL database, and dispatches complaint emails with zero manual intervention.',
    color: '#ff6b6b',
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section tag */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-accent font-mono text-sm">03</span>
            <div className="w-12 h-[1px] bg-accent" />
            <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
              Selected Work
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex items-end justify-between mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
              Featured <GradientText>Projects</GradientText>
            </h2>
            <Magnet strength={0.15}>
              <Link
                to="/projects"
                className="hidden md:inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors tracking-wider uppercase"
              >
                View All &rarr;
              </Link>
            </Magnet>
          </div>
        </ScrollReveal>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ScrollReveal key={project.id} delay={0.15 + i * 0.1}>
              <ProjectCard project={project} index={i} />
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile view all */}
        <ScrollReveal delay={0.4}>
          <div className="mt-10 text-center md:hidden">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-accent tracking-wider uppercase"
            >
              View All Projects &rarr;
            </Link>
          </div>
        </ScrollReveal>
      </div>

      <div className="gradient-line mt-32 max-w-[1400px] mx-auto" />
    </section>
  );
}

import { motion } from 'framer-motion';
import SplitText from '../components/bits/SplitText';
import ScrollReveal from '../components/bits/ScrollReveal';
import ProjectCard from '../components/ProjectCard';

const ALL_PROJECTS = [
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
  {
    id: 'cbs-abuse-detection',
    title: 'CBS Abuse Detection',
    subtitle: 'AI Content Moderation Pipeline',
    tags: ['AI/ML', 'Data Pipeline', 'NLP'],
    year: '2025',
    description:
      'A batch processing pipeline that analyzes customer service conversations for abusive content using Google Gemini, classifying messages into severity tiers with profanity, threat, and insult detection.',
    color: '#ffa726',
  },
  {
    id: 'sms-forwarder',
    title: 'OTP Forwarder',
    subtitle: 'Android SMS Forwarding Application',
    tags: ['Mobile', 'Android', 'Java'],
    year: '2025',
    description:
      'A native Android application that intercepts incoming SMS messages and forwards them via email using SMTP. Supports OTP detection, multi-recipient forwarding, dark mode, and background service operation.',
    color: '#4ecdc4',
  },
];

export default function ProjectsPage() {
  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="text-accent font-mono text-sm">Index</span>
            <div className="w-12 h-[1px] bg-accent" />
            <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
              All Projects
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6">
            <SplitText text="Projects" splitBy="char" delay={0.2} duration={0.03} />
          </h1>

          <p className="text-text-muted text-lg md:text-xl max-w-2xl">
            A collection of production systems, AI platforms, and engineering work
            that solves real business problems.
          </p>
        </motion.div>

        {/* Project grid — inspired by Chris K's /projects layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ALL_PROJECTS.map((project, i) => (
            <ScrollReveal key={project.id} delay={0.1 + i * 0.08}>
              <ProjectCard project={project} index={i} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

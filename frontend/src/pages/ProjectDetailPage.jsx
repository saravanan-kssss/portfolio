import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SplitText from '../components/bits/SplitText';
import ScrollReveal from '../components/bits/ScrollReveal';
import GradientText from '../components/bits/GradientText';
import SpotlightCard from '../components/bits/SpotlightCard';
import { ArrowLeft } from 'lucide-react';

const PROJECTS_DATA = {
  'nlp-analytics-platform': {
    title: 'NLP Analytics Platform',
    subtitle: 'Enterprise Natural Language to SQL Engine',
    tags: ['AI Engineering', 'Full-Stack', 'Data Platform'],
    year: '2025 - Present',
    color: '#00d4aa',
    description: [
      'Built a production NLP-to-SQL engine serving business teams across Matrimony.com. Users ask questions in plain English and receive accurate SQL results from petabyte-scale databases.',
      'Engineered multi-LLM provider support with automatic failover between Gemini, Grok, and local Ollama models. Implemented intelligent prompt caching that reduced API costs by 60%.',
      'Integrated with Tableau for visualization, Slack for notifications, and LDAP for enterprise authentication. The system handles payment tracking, incentive calculations, and real-time call analytics.',
    ],
    tech: ['Python', 'Flask', 'FastAPI', 'Vertica', 'Hive', 'MySQL', 'Gemini AI', 'Grok', 'Tableau API', 'Slack SDK', 'LDAP'],
    metrics: [
      { label: 'Lines of Code', value: '23,000+' },
      { label: 'Daily Active Users', value: '50+' },
      { label: 'Databases Connected', value: '3' },
      { label: 'LLM Providers', value: '3' },
    ],
  },
  'ai-interview-system': {
    title: 'AI Interview System',
    subtitle: 'Voice-Powered HR Interview Platform',
    tags: ['AI/ML', 'Full-Stack', 'Voice Tech'],
    year: '2025 - Present',
    color: '#7b61ff',
    description: [
      'Designed and built an end-to-end AI interview platform for Matrimony.com hiring pipeline. The system handles everything from resume parsing and ATS scoring to conducting live voice interviews.',
      'Implemented real-time voice communication via WebSockets with Google Cloud Speech-to-Text and Text-to-Speech, supporting Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Gujarati, Marathi, and English.',
      'Built a competency-based evaluation framework with BEI rubrics where Gemini evaluates candidate answers against predefined scoring criteria. Integrated YOLOv8 for real-time proctoring to detect unauthorized assistance.',
    ],
    tech: ['FastAPI', 'React', 'WebSockets', 'Gemini AI', 'Google Cloud TTS/STT', 'YOLOv8', 'MySQL', 'TailwindCSS', 'LDAP'],
    metrics: [
      { label: 'Languages Supported', value: '9' },
      { label: 'Production Server', value: '9,300+ LOC' },
      { label: 'Competency Rubrics', value: '50+' },
      { label: 'Interview Types', value: '4' },
    ],
  },
  'pri-ill-email-service': {
    title: 'PRI/ILL Email Service',
    subtitle: 'Automated Telecom Complaint System',
    tags: ['Backend', 'Automation', 'DevOps'],
    year: '2025',
    color: '#ff6b6b',
    description: [
      'Built a production complaint automation system that integrates with PagerDuty monitoring. When a telecom service goes down, the system automatically identifies the vendor, retrieves contact details, and sends structured complaint emails.',
      'Implemented JWT authentication with both cookie-based dashboard access and Bearer token API access. Added rate limiting, duplicate email suppression, and comprehensive security headers.',
      'Created a full admin dashboard with service CRUD, Excel import, SMTP configuration, email template editor with live preview, complaint log viewer with filtering, and incident statistics.',
    ],
    tech: ['Flask', 'aiomysql', 'JWT', 'SMTP', 'PagerDuty', 'Jinja2', 'JavaScript'],
    metrics: [
      { label: 'Response Time', value: '< 3s' },
      { label: 'Dashboard Pages', value: '6' },
      { label: 'Auth Methods', value: '2' },
      { label: 'Uptime', value: '99.9%' },
    ],
  },
  'cbs-abuse-detection': {
    title: 'CBS Abuse Detection',
    subtitle: 'AI Content Moderation Pipeline',
    tags: ['AI/ML', 'Data Pipeline', 'NLP'],
    year: '2025',
    color: '#ffa726',
    description: [
      'Developed an abusive content detection system powered by Google Gemini API that processes CSV exports of customer service conversations. The system classifies each message into Safe, Moderate Offensive, or Severe Offensive categories.',
      'Implemented multi-dimensional analysis detecting profanity, threats, and insults with confidence scoring. Built batch processing with intermediate saves and comprehensive logging.',
      'Created detailed statistical reporting with category distribution, severity breakdowns, content flag summaries, and API usage tracking.',
    ],
    tech: ['Python', 'Gemini AI', 'Pandas', 'CSV Processing', 'Logging'],
    metrics: [
      { label: 'Severity Levels', value: '5' },
      { label: 'Detection Categories', value: '3' },
      { label: 'Content Flags', value: '3' },
      { label: 'Processing', value: 'Batch' },
    ],
  },
  'sms-forwarder': {
    title: 'OTP Forwarder',
    subtitle: 'Android SMS Forwarding Application',
    tags: ['Mobile', 'Android', 'Java'],
    year: '2025',
    color: '#4ecdc4',
    description: [
      'Built a native Android app using Java that runs as a background service to intercept SMS messages via BroadcastReceiver. The app intelligently detects OTP-containing messages using keyword and pattern matching.',
      'Implemented foreground service for reliable background operation with proper notification channels. Added battery optimization bypass, boot receiver for auto-start, and configurable SMTP settings.',
      'Designed a clean Material Design UI with dark mode toggle, multi-recipient email support, test message functionality, and comprehensive settings management.',
    ],
    tech: ['Java', 'Android SDK', 'JavaMail', 'BroadcastReceiver', 'Material Design'],
    metrics: [
      { label: 'Platform', value: 'Android' },
      { label: 'Min SDK', value: '24' },
      { label: 'Services', value: 'Foreground' },
      { label: 'Auth', value: 'SMTP' },
    ],
  },
};

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = PROJECTS_DATA[id];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Project not found</h1>
          <Link to="/projects" className="text-accent">
            &larr; Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors mb-12"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Header */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-[11px] font-medium tracking-wider uppercase rounded-full border border-border text-text-muted"
              >
                {tag}
              </span>
            ))}
            <span className="text-xs text-text-dim font-mono ml-auto">
              {project.year}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-4">
            <SplitText text={project.title} splitBy="char" delay={0.1} duration={0.03} />
          </h1>
          <p className="text-xl text-text-muted">{project.subtitle}</p>

          {/* Color accent bar */}
          <motion.div
            className="h-1 rounded-full mt-8"
            style={{ background: project.color }}
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
          />
        </div>

        {/* Metrics */}
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {project.metrics.map((m) => (
              <SpotlightCard
                key={m.label}
                spotlightColor={`${project.color}12`}
                hoverBorderColor={`${project.color}30`}
              >
                <div className="p-6 text-center">
                  <div
                    className="font-display text-2xl font-bold mb-1"
                    style={{ color: project.color }}
                  >
                    {m.value}
                  </div>
                  <div className="text-xs text-text-muted tracking-wide">
                    {m.label}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </ScrollReveal>

        {/* Description */}
        <div className="space-y-6 mb-16">
          {project.description.map((para, i) => (
            <ScrollReveal key={i} delay={0.1 + i * 0.08}>
              <p className="text-text-muted text-base md:text-lg leading-relaxed">
                {para}
              </p>
            </ScrollReveal>
          ))}
        </div>

        {/* Tech stack */}
        <ScrollReveal delay={0.2}>
          <div className="border-t border-border pt-10">
            <h3 className="font-display text-lg font-semibold mb-6">
              <GradientText>Technology Stack</GradientText>
            </h3>
            <div className="flex flex-wrap gap-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-4 py-2 text-sm font-mono border border-border rounded-lg text-text-muted hover:border-accent hover:text-accent transition-colors duration-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

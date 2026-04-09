import { motion } from 'framer-motion';
import SplitText from '../components/bits/SplitText';
import ScrollReveal from '../components/bits/ScrollReveal';
import GradientText from '../components/bits/GradientText';
import AnimatedContent from '../components/bits/AnimatedContent';
import SpotlightCard from '../components/bits/SpotlightCard';
import Aurora from '../components/bits/Aurora';
import Skills from '../components/Skills';

const APPROACH = [
  {
    number: '01',
    title: 'Understand the Problem',
    description:
      'Before writing a single line of code, I deeply understand the business context, user pain points, and success criteria. The best technical solution solves the right problem.',
    color: '#00d4aa',
  },
  {
    number: '02',
    title: 'Architect for Production',
    description:
      'I design systems that handle real-world scale from day one. Proper error handling, logging, authentication, and monitoring are not afterthoughts — they are foundational.',
    color: '#7b61ff',
  },
  {
    number: '03',
    title: 'Ship and Iterate',
    description:
      'Working software beats perfect plans. I ship MVPs quickly, gather feedback, and iterate. Every system I build is in active production use, serving real users daily.',
    color: '#ff6b6b',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <Aurora />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-accent font-mono text-sm">About</span>
            <div className="w-12 h-[1px] bg-accent" />
          </motion.div>

          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-8">
            <SplitText text="About Me" splitBy="char" delay={0.3} duration={0.04} />
          </h1>

          <div className="max-w-3xl">
            <AnimatedContent delay={0.6} stagger={0.15}>
              <p className="text-xl md:text-2xl text-text-muted leading-relaxed font-light">
                I'm a full-stack developer and AI engineer who believes the best technology
                is invisible — it just works, solves the problem, and gets out of the way.
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                At Matrimony.com, I build the internal platforms that power business
                operations — from conversational analytics engines to AI-driven hiring
                tools. My work spans the full stack, from database architecture to
                real-time voice interfaces.
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                What sets me apart is that I don't just write code — I ship
                production systems. Every project in my portfolio is actively used by
                real people solving real problems. That bias toward shipping is what
                drives my engineering decisions.
              </p>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-16">
              My <GradientText>Approach</GradientText>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {APPROACH.map((item, i) => (
              <ScrollReveal key={item.number} delay={0.1 + i * 0.1}>
                <SpotlightCard
                  className="h-full"
                  spotlightColor={`${item.color}12`}
                  hoverBorderColor={`${item.color}30`}
                >
                  <div className="p-8 flex flex-col h-full">
                    <span
                      className="font-mono text-sm font-bold mb-6"
                      style={{ color: item.color }}
                    >
                      {item.number}
                    </span>
                    <h3 className="font-display text-xl font-bold mb-4">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed flex-1">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills section */}
      <Skills />
    </div>
  );
}

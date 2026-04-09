import ScrollReveal from './bits/ScrollReveal';
import GradientText from './bits/GradientText';
import AnimatedContent from './bits/AnimatedContent';

const STATS = [
  { value: '5+', label: 'Production Systems' },
  { value: '23K+', label: 'Lines Shipped' },
  { value: '9', label: 'Languages Supported' },
  { value: '3', label: 'LLM Providers' },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section tag */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-accent font-mono text-sm">02</span>
            <div className="w-12 h-[1px] bg-accent" />
            <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
              About
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — statement */}
          <div>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-8">
                I build{' '}
                <GradientText>intelligent systems</GradientText>{' '}
                that ship to production and{' '}
                <GradientText from="#7b61ff" via="#00d4aa" to="#7b61ff">
                  solve real problems
                </GradientText>
              </h2>
            </ScrollReveal>
            <AnimatedContent delay={0.3} stagger={0.15}>
              <p className="text-text-muted text-lg leading-relaxed">
                I architect and ship production-grade AI platforms at Matrimony.com,
                turning complex business requirements into polished, scalable solutions.
              </p>
              <p className="text-text-muted text-lg leading-relaxed">
                From NLP-powered analytics engines that translate plain English into SQL
                across distributed databases, to AI interview systems conducting voice
                conversations in 9 Indian languages — I build tools that people actually
                use every day.
              </p>
              <p className="text-text-muted text-lg leading-relaxed">
                My work sits at the intersection of full-stack engineering and applied AI,
                where clean backend architecture meets the cutting edge of large language
                models.
              </p>
            </AnimatedContent>
          </div>

          {/* Right — stats grid */}
          <div className="flex items-end">
            <div className="grid grid-cols-2 gap-6 w-full">
              {STATS.map((stat, i) => (
                <ScrollReveal key={stat.label} delay={0.2 + i * 0.1}>
                  <div className="border border-border rounded-2xl p-6 md:p-8 bg-bg-card hover:border-border-hover transition-colors duration-300">
                    <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-text-muted tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="gradient-line mt-32 max-w-[1400px] mx-auto" />
    </section>
  );
}

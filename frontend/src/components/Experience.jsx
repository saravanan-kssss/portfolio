import ScrollReveal from './bits/ScrollReveal';
import GradientText from './bits/GradientText';
import StarBorder from './bits/StarBorder';

const TECH_BELT = [
  'Python', 'FastAPI', 'Flask', 'React', 'MySQL', 'Vertica', 'Hive',
  'Gemini AI', 'WebSockets', 'LDAP', 'JWT', 'Docker', 'GCP', 'Tableau',
  'Pandas', 'YOLOv8', 'Spark', 'Android', 'Java', 'TailwindCSS',
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-accent font-mono text-sm">05</span>
            <div className="w-12 h-[1px] bg-accent" />
            <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
              Experience
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-16">
            Where I <GradientText>Work</GradientText>
          </h2>
        </ScrollReveal>

        {/* Experience card */}
        <ScrollReveal delay={0.2}>
          <StarBorder className="w-full" color="#00d4aa" speed={8}>
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
                    Full-Stack Developer & AI Engineer
                  </h3>
                  <p className="text-accent font-medium text-lg">
                    Matrimony.com
                  </p>
                </div>
                <span className="text-sm text-text-dim font-mono tracking-wide shrink-0 md:mt-2">
                  Present
                </span>
              </div>

              <p className="text-text-muted text-base leading-relaxed mb-8 max-w-3xl">
                Architecting and shipping production AI platforms including NLP-to-SQL
                engines, voice-based interview systems, and automated operations tools
                serving enterprise business teams.
              </p>

              <div className="space-y-3">
                {[
                  'Built NLP analytics platform processing queries across Vertica, Hive, and MySQL',
                  'Developed AI interview system supporting 9 Indian languages with real-time voice',
                  'Created automated complaint system integrating PagerDuty with vendor email dispatch',
                  'Engineered content moderation pipeline using Gemini AI for abuse detection',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-accent mt-1.5 shrink-0">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                        <rect width="8" height="8" rx="2" />
                      </svg>
                    </span>
                    <span className="text-sm text-text-muted leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </StarBorder>
        </ScrollReveal>

        {/* Tech marquee */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 overflow-hidden">
            <div className="flex gap-4 animate-marquee whitespace-nowrap">
              {[...TECH_BELT, ...TECH_BELT].map((tech, i) => (
                <span
                  key={i}
                  className="inline-flex px-4 py-2 text-xs font-mono tracking-wider text-text-dim border border-border rounded-full hover:border-accent hover:text-accent transition-colors duration-300 cursor-default shrink-0"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 25s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
        </ScrollReveal>
      </div>

      <div className="gradient-line mt-32 max-w-[1400px] mx-auto" />
    </section>
  );
}

import ScrollReveal from './bits/ScrollReveal';
import GradientText from './bits/GradientText';
import Magnet from './bits/Magnet';
import Particles from './bits/Particles';
import ShinyText from './bits/ShinyText';
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';

const LINKS = [
  {
    label: 'Email',
    value: 'saravanan.dev@outlook.com',
    href: 'mailto:saravanan.dev@outlook.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'github.com/saravanan',
    href: 'https://github.com/saravanan',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/saravanan',
    href: 'https://linkedin.com/in/saravanan',
    icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-40 overflow-hidden">
      <Particles count={35} color="#00d4aa" speed={0.2} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-accent font-mono text-sm">06</span>
            <div className="w-12 h-[1px] bg-accent" />
            <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
              Contact
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Let's build something{' '}
            <GradientText>remarkable</GradientText>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-text-muted text-lg md:text-xl max-w-2xl mb-16 leading-relaxed">
            Open to full-time roles, freelance projects, and interesting collaborations.
            If you have a challenging problem that needs solving, I'd love to hear about it.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LINKS.map((link, i) => (
            <ScrollReveal key={link.label} delay={0.25 + i * 0.08}>
              <Magnet strength={0.1}>
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 p-6 rounded-2xl border border-border bg-bg-card hover:border-accent transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-bg-elevated flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                    <link.icon
                      size={20}
                      className="text-text-muted group-hover:text-accent transition-colors"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-text-dim tracking-wider uppercase mb-1">
                      {link.label}
                    </div>
                    <div className="text-sm text-text truncate">
                      {link.value}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-text-dim group-hover:text-accent transition-colors shrink-0"
                  />
                </a>
              </Magnet>
            </ScrollReveal>
          ))}
        </div>

        {/* Big CTA */}
        <ScrollReveal delay={0.5}>
          <div className="mt-20 text-center">
            <Magnet strength={0.15}>
              <a
                href="mailto:saravanan.dev@outlook.com"
                className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-[#050505] font-bold text-sm tracking-wider uppercase rounded-full hover:scale-[1.03] transition-transform"
              >
                <ShinyText speed={4}>
                  <span className="text-[#050505]">Write a Message</span>
                </ShinyText>
                <ArrowUpRight size={18} />
              </a>
            </Magnet>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

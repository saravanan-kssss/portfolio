import { motion } from 'framer-motion';
import SplitText from './bits/SplitText';
import BlurText from './bits/BlurText';
import Aurora from './bits/Aurora';
import DecryptedText from './bits/DecryptedText';
import Magnet from './bits/Magnet';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <Aurora />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-12 pt-24 pb-10">
        {/* Section tag */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="text-accent font-mono text-sm">01</span>
          <div className="w-12 h-[1px] bg-accent" />
          <span className="text-text-muted text-xs tracking-[0.3em] uppercase">
            Introduction
          </span>
        </motion.div>

        {/* Main heading */}
        <h1 className="font-display font-bold leading-[0.95] tracking-[-0.03em] mb-8">
          <div className="text-[clamp(2.5rem,5.5vw,5rem)]">
            <SplitText text="Saravanan" splitBy="char" delay={0.4} duration={0.04} />
          </div>
          <div className="text-[clamp(1rem,2.5vw,1.8rem)] text-text-muted font-light mt-4 font-body">
            <SplitText
              text="Full-Stack Developer & AI Engineer"
              splitBy="word"
              delay={0.8}
              duration={0.08}
            />
          </div>
        </h1>

        {/* Description */}
        <div className="max-w-2xl mt-6">
          <p className="text-base md:text-lg text-text-muted leading-relaxed font-light">
            <BlurText
              text="Building intelligent systems that solve real business problems. Specializing in NLP engines, AI-powered platforms, and scalable full-stack architectures."
              delay={1.2}
            />
          </p>
        </div>

        {/* Status line */}
        <motion.div
          className="flex flex-wrap items-center gap-6 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <DecryptedText
              text="Available for opportunities"
              className="text-sm text-text-muted"
              speed={30}
              revealDelay={1800}
            />
          </div>
          <span className="text-text-dim">|</span>
          <span className="text-sm text-text-dim font-mono">
            Matrimony.com
          </span>
          <span className="text-text-dim">|</span>
          <span className="text-sm text-text-dim font-mono">India</span>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          <Magnet strength={0.2}>
            <a
              href="/projects"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent text-[#050505] font-semibold text-sm tracking-wider uppercase rounded-full overflow-hidden transition-transform hover:scale-[1.02]"
            >
              <span className="relative z-10">View Work</span>
              <span className="relative z-10 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>
          </Magnet>
          <Magnet strength={0.2}>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 border border-border-hover text-text text-sm tracking-wider uppercase rounded-full hover:border-accent hover:text-accent transition-all duration-300"
            >
              Get in Touch
            </a>
          </Magnet>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-text-dim">
          Scroll
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={16} className="text-text-dim" />
        </motion.div>
      </motion.div>
    </section>
  );
}

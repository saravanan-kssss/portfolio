import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SpotlightCard from './bits/SpotlightCard';

export default function ProjectCard({ project, index }) {
  return (
    <Link to={`/projects/${project.id}`} className="block group">
      <SpotlightCard
        className="h-full"
        spotlightColor={`${project.color}15`}
        hoverBorderColor={`${project.color}40`}
      >
        <div className="p-8 md:p-10 flex flex-col h-full">
          {/* Header row */}
          <div className="flex items-start justify-between mb-8">
            <span className="font-mono text-sm text-text-dim">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-xs text-text-dim font-mono tracking-wide">
              {project.year}
            </span>
          </div>

          {/* Color accent bar */}
          <div
            className="w-10 h-1 rounded-full mb-6 transition-all duration-500 group-hover:w-16"
            style={{ background: project.color }}
          />

          {/* Title */}
          <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-3 group-hover:text-text transition-colors">
            {project.title}
          </h3>

          {/* Subtitle */}
          <p className="text-text-muted text-sm mb-6 leading-relaxed">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="text-text-muted text-sm leading-relaxed mb-8 line-clamp-3 flex-1">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-[11px] font-medium tracking-wider uppercase rounded-full border border-border text-text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* View link */}
          <div className="flex items-center gap-2 text-sm font-medium tracking-wide">
            <span
              className="transition-colors duration-300"
              style={{ color: project.color }}
            >
              View Project
            </span>
            <motion.span
              className="inline-block"
              style={{ color: project.color }}
              whileHover={{ x: 4 }}
            >
              &rarr;
            </motion.span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}

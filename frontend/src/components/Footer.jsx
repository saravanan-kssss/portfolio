import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-border-hover flex items-center justify-center font-display text-xs font-bold">
            SK
          </div>
          <span className="text-sm text-text-dim">
            &copy; {new Date().getFullYear()} Saravanan
          </span>
        </div>

        <div className="flex items-center gap-6">
          {[
            { href: 'https://github.com/saravanan', icon: Github },
            { href: 'https://linkedin.com/in/saravanan', icon: Linkedin },
            { href: 'mailto:saravanan.dev@outlook.com', icon: Mail },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-dim hover:text-accent transition-colors"
            >
              <item.icon size={18} />
            </a>
          ))}
        </div>

        <span className="text-xs text-text-dim font-mono">
          Built with FastAPI + React
        </span>
      </div>
    </footer>
  );
}

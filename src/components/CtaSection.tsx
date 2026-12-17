import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {Reveal} from './Reveal';

interface CtaSectionProps {
  heading?: string;
  text?: string;
  buttonLabel?: string;
}

export default function CtaSection({
  heading = "Let's Build Something Together.",
  text = 'Have a project in mind? Get in touch with our team to discuss your requirements.',
  buttonLabel = 'Request a Quote',
}: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#172B45] via-[#164F91] to-[#2879C8] py-20 lg:py-24 text-white">
      {/* Subtle Architectural Grid Geometry */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-tight">
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-[#F4F7FB]/90 leading-relaxed max-w-xl">
              {text}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-white text-[#164F91] font-display font-bold text-base shadow-lg hover:bg-[#F4F7FB] hover:translate-y-[-2px] active:translate-y-0 transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

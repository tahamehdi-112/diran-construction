import {motion} from 'motion/react';
import SmartImage from './SmartImage';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
  backgroundAlt: string;
}

export default function PageHero({
  kicker,
  title,
  subtitle,
  backgroundImage,
  backgroundAlt,
}: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#172B45] text-white overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        <SmartImage
          src={backgroundImage}
          alt={backgroundAlt}
          priority
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#172B45]/95 via-[#172B45]/82 to-[#164F91]/70" />
      </div>

      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl space-y-4"
        >
          <p className="text-sm font-medium text-[#75B9ED] tracking-wide">
            {kicker}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[1.08]">
            {title}
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

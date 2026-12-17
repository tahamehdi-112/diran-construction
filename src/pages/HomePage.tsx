import {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion, useScroll, useTransform} from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  Handshake,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  GALLERY_ITEMS,
  GalleryItem,
  IMAGES,
  SERVICE_PROJECTS,
  SERVICES_CATALOG,
  WHY_CHOOSE_US,
} from '../data/siteContent';
import SmartImage from '../components/SmartImage';
import {Reveal, StaggerGrid, StaggerItem} from '../components/Reveal';
import CtaSection from '../components/CtaSection';

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FeatureIcon({name}: {name: 'shield' | 'briefcase' | 'layers' | 'handshake'}) {
  const props = {className: 'w-6 h-6 text-[#164F91]', strokeWidth: 1.75};
  switch (name) {
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
  }
}

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(
    null,
  );

  useEffect(() => {
    document.title =
      'Diran Container Services (SMC-Private) Limited | Container & Modular Solutions';
  }, []);

  useEffect(() => {
    if (selectedGalleryIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedGalleryIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedGalleryIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedGalleryIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedGalleryIndex]);

  const scrollToIntro = () => {
    document.getElementById('company-intro')?.scrollIntoView({behavior: 'smooth'});
  };

  const activeGalleryItem: GalleryItem | null =
    selectedGalleryIndex !== null ? GALLERY_ITEMS[selectedGalleryIndex] : null;

  return (
    <>
      {/* 1. Full-Screen Cinematic Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center bg-[#172B45] text-white overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          style={{y: bgY, scale: bgScale}}
          className="absolute inset-0 will-change-transform"
        >
          <SmartImage
            src={IMAGES.heroArchitecture}
            alt="Modern two-story corporate blue and white modular container complex in Gilgit mountain valley"
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#172B45]/92 via-[#172B45]/75 to-[#164F91]/48" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#172B45]/85 via-transparent to-[#172B45]/40" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 w-full">
          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, ease: EASE_EXPO}}
              className="text-sm sm:text-base font-medium text-[#75B9ED] tracking-wide"
            >
              {COMPANY_INFO.name} · Gilgit, Pakistan
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 0.08, ease: EASE_EXPO}}
              className="font-display font-bold tracking-tight text-balance leading-[1.06]"
              style={{fontSize: 'clamp(2.35rem, 5vw, 4.25rem)'}}
            >
              Building Possibilities. Delivering Excellence.
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 0.16, ease: EASE_EXPO}}
              className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl"
            >
              Reliable Container Solutions and Professional Services, Built Around Your Needs.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.24, ease: EASE_EXPO}}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#2879C8] text-white font-display font-semibold text-base shadow-lg hover:bg-[#75B9ED] hover:text-[#172B45] hover:translate-y-[-2px] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B9ED]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/35 bg-white/10 backdrop-blur-xs text-white font-display font-semibold text-base hover:bg-white hover:text-[#172B45] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Contact Our Team</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.button
          type="button"
          onClick={scrollToIntro}
          aria-label="Scroll to company introduction"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 0.6, duration: 0.6}}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-xs font-medium text-white/80 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white rounded-md px-3 py-1.5"
        >
         
          <motion.span
            animate={{y: [0, 6, 0]}}
            transition={{repeat: Infinity, duration: 1.8, ease: 'easeInOut'}}
          >
            <ChevronDown className="w-5 h-5 text-[#75B9ED]" />
          </motion.span>
        </motion.button>
      </section>

      {/* 2. Company Introduction Section */}
      <section
        id="company-intro"
        className="py-20 lg:py-28 bg-white border-b border-[#164F91]/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#2879C8]">
                  Company Overview
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance leading-tight">
                  Your Trusted Partner in Container Solutions
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                <p>
                  {COMPANY_INFO.name} delivers practical, reliable container and
                  construction-related services for commercial, institutional, and
                  private clients across Gilgit and the surrounding region.
                </p>
                <p>
                  We combine disciplined steel workmanship with responsive client
                  consultation—helping organizations plan, adapt, and deploy
                  durable container-based structures tailored to their operational
                  needs and site conditions.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6 border-t border-[#164F91]/10">
                <div className="pt-4">
                  <p className="text-xs font-medium text-slate-500">
                    Headquarters
                  </p>
                  <p className="font-display font-semibold text-[#172B45] mt-0.5">
                    Sakwar, Gilgit, Pakistan
                  </p>
                </div>
                <div className="pt-4">
                  <p className="text-xs font-medium text-slate-500">
                    Chief Executive
                  </p>
                  <p className="font-display font-semibold text-[#172B45] mt-0.5">
                    {COMPANY_INFO.chiefExecutive}
                  </p>
                </div>
                <div className="pt-4 sm:ml-auto">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#164F91] hover:text-[#2879C8] transition-colors"
                  >
                    <span>More About Our Company</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-xl overflow-hidden border border-[#164F91]/12 shadow-[0_14px_40px_rgba(23,43,69,0.08)] group">
                <SmartImage
                  src={IMAGES.aboutInterior}
                  alt="Finished modular container interior workspace with clean steel framing and daylight"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Services Preview Section */}
      <section className="py-20 lg:py-28 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#2879C8]">
                Capabilities &amp; Solutions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
                Container Services Built Around Real Project Requirements
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#164F91] hover:text-[#2879C8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES_CATALOG.map((service) => (
              <StaggerItem key={service.id}>
                <article className="h-full bg-white rounded-xl border border-[#164F91]/10 overflow-hidden flex flex-col group hover:border-[#2879C8]/40 hover:shadow-[0_14px_34px_rgba(22,79,145,0.09)] transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden bg-[#172B45]/5">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-slate-500">
                        <span className="font-semibold text-[#2879C8] tabular-nums">
                          {service.index}
                        </span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span>{service.categoryLabel}</span>
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#172B45] group-hover:text-[#164F91] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#164F91]/8">
                      <Link
                        to={`/services#${service.id}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#164F91] group-hover:text-[#2879C8] transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-20">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-semibold text-[#2879C8]">
                  Built on Site
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#172B45] tracking-tight text-balance">
                  A Closer Look at Our Project Work
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Explore modular builds, steel framing, interior fit-outs, and
                  the details that go into working at remote sites.
                </p>
              </div>
              <Link
                to="/services#project-gallery"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#164F91] hover:text-[#2879C8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Project Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {SERVICE_PROJECTS.map((project) => (
                <StaggerItem key={project.id}>
                  <article className="h-full bg-white rounded-xl border border-[#164F91]/10 overflow-hidden flex flex-col group hover:border-[#2879C8]/40 hover:shadow-[0_14px_34px_rgba(22,79,145,0.09)] transition-all duration-300">
                    <div className="aspect-[4/3] overflow-hidden bg-[#172B45]/5">
                      <SmartImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <p className="text-xs font-semibold text-[#2879C8] tabular-nums mb-2">
                        PROJECT {project.index}
                      </p>
                      <h4 className="font-display text-lg font-bold text-[#172B45] group-hover:text-[#164F91] transition-colors">
                        {project.title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                        {project.description}
                      </p>
                      <Link
                        to={`/services#${project.id}`}
                        className="mt-5 pt-4 border-t border-[#164F91]/8 inline-flex items-center gap-2 text-sm font-semibold text-[#164F91] group-hover:text-[#2879C8] transition-colors"
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold text-[#2879C8]">
              Our Working Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
              Why Choose Diran Container Services?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We prioritize clear communication, dependable workmanship, and
              practical container solutions tailored to every client engagement.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <div className="h-full p-7 rounded-xl bg-[#F4F7FB] border border-[#164F91]/10 hover:bg-white hover:border-[#2879C8]/40 hover:shadow-[0_12px_30px_rgba(22,79,145,0.08)] transition-all duration-300 flex flex-col space-y-5">
                  <div className="w-12 h-12 rounded-lg bg-white border border-[#164F91]/12 flex items-center justify-center shadow-xs">
                    <FeatureIcon name={pillar.iconName} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-[#172B45]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Featured Visual Showcase Gallery */}
      <section className="py-20 lg:py-28 bg-[#F4F7FB] border-t border-[#164F91]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#2879C8]">
                Visual Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
                Industrial Containers, Offices &amp; Modular Environments
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-sm">
              Select any photograph below to inspect architectural and fabrication
              details in full view.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, idx) => {
              const isWide = idx === 0 || idx === 3 || idx === 4;
              return (
                <StaggerItem
                  key={item.id}
                  className={`h-full lg:h-[360px] ${
                    isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedGalleryIndex(idx)}
                    className="w-full h-full text-left group relative rounded-xl overflow-hidden bg-[#172B45] border border-[#164F91]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2879C8] block"
                  >
                    <div className="w-full aspect-[4/3] lg:h-full lg:aspect-auto overflow-hidden">
                      <SmartImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-[#172B45]/90 via-[#172B45]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/15 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="w-4 h-4" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white space-y-1">
                      <p className="text-xs font-medium text-[#75B9ED]">
                        {item.category}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 line-clamp-1">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Lightbox Modal for Visual Showcase */}
      <AnimatePresence>
        {activeGalleryItem && selectedGalleryIndex !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 bg-[#172B45]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedGalleryIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeGalleryItem.title}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.25, ease: EASE_EXPO}}
              className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] bg-[#172B45]">
                <SmartImage
                  src={activeGalleryItem.image}
                  alt={activeGalleryItem.imageAlt}
                  priority
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedGalleryIndex(null)}
                  aria-label="Close image preview"
                  className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#172B45]/80 text-white hover:bg-[#164F91] flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#2879C8]">
                    {activeGalleryItem.category}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#172B45]">
                    {activeGalleryItem.title}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {activeGalleryItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedGalleryIndex(
                        (selectedGalleryIndex - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length,
                      )
                    }
                    aria-label="Previous showcase image"
                    className="w-10 h-10 rounded-lg border border-[#164F91]/20 text-[#172B45] hover:bg-[#F4F7FB] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedGalleryIndex(
                        (selectedGalleryIndex + 1) % GALLERY_ITEMS.length,
                      )
                    }
                    aria-label="Next showcase image"
                    className="w-10 h-10 rounded-lg border border-[#164F91]/20 text-[#172B45] hover:bg-[#F4F7FB] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Full-Width Blue Call To Action */}
      <CtaSection />
    </>
  );
}

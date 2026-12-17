import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, CheckCircle2, Compass, Target} from 'lucide-react';
import {ABOUT_CONTENT, COMPANY_INFO, IMAGES} from '../data/siteContent';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import {Reveal, StaggerGrid, StaggerItem} from '../components/Reveal';
import CtaSection from '../components/CtaSection';

export default function AboutPage() {
  useEffect(() => {
    document.title =
      'About Us | Diran Container Services (SMC-Private) Limited';
  }, []);

  return (
    <>
      <PageHero
        kicker={`${COMPANY_INFO.name} · Gilgit, Pakistan`}
        title="About Diran Container Services"
        subtitle="Committed to Professional Container Solutions and Customer Satisfaction."
        backgroundImage={IMAGES.customStructures}
        backgroundAlt="Custom multi-container facility in mountain valley"
      />

      {/* 1. Company Overview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-xl overflow-hidden border border-[#164F91]/12 shadow-[0_14px_40px_rgba(23,43,69,0.08)]">
                <SmartImage
                  src={IMAGES.aboutInterior}
                  alt="Clean converted shipping container workspace interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#2879C8]">
                  01. Company Overview
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
                  Focused Container &amp; Construction Expertise in Gilgit
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                {ABOUT_CONTENT.overviewParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-[#164F91]/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Registered Entity
                  </p>
                  <p className="font-display font-semibold text-[#172B45] mt-1">
                    {COMPANY_INFO.name}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Leadership &amp; Base
                  </p>
                  <p className="font-display font-semibold text-[#172B45] mt-1">
                    {COMPANY_INFO.chiefExecutive} · Gilgit, Pakistan
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2 & 3. Our Mission & Our Vision */}
      <section className="relative py-20 lg:py-24 bg-[#F4F7FB] overflow-hidden border-y border-[#164F91]/8">
        {/* Subtle decorative background geometric rings */}
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 w-96 h-96 rounded-full border border-[#2879C8]/12 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -left-16 -bottom-16 w-72 h-72 rounded-full border border-[#164F91]/10 pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full bg-white rounded-xl p-8 lg:p-10 border border-[#164F91]/12 space-y-5">
                <div className="w-12 h-12 rounded-lg bg-[#F4F7FB] border border-[#164F91]/12 flex items-center justify-center">
                  <Target className="w-6 h-6 text-[#164F91]" strokeWidth={1.75} />
                </div>
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#2879C8]">
                    02. Purpose
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172B45]">
                    Our Mission
                  </h2>
                </div>
                <p className="text-base text-slate-600 leading-relaxed">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full bg-white rounded-xl p-8 lg:p-10 border border-[#164F91]/12 space-y-5">
                <div className="w-12 h-12 rounded-lg bg-[#F4F7FB] border border-[#164F91]/12 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-[#164F91]" strokeWidth={1.75} />
                </div>
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#2879C8]">
                    03. Direction
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172B45]">
                    Our Vision
                  </h2>
                </div>
                <p className="text-base text-slate-600 leading-relaxed">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Our Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold text-[#2879C8]">
              04. Our Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
              Principles That Guide Every Project
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CONTENT.values.map((val) => (
              <StaggerItem key={val.index}>
                <div className="h-full p-7 rounded-xl bg-[#F4F7FB] border border-[#164F91]/10 space-y-4">
                  <p className="font-display text-2xl font-bold text-[#2879C8] tabular-nums">
                    {val.index}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#172B45]">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Our Commitment to Customers */}
      <section className="py-20 lg:py-28 bg-[#F4F7FB] border-t border-[#164F91]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#2879C8]">
                  05. Client Partnership
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
                  Our Commitment to Customers
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Every container solution begins with understanding how you plan
                  to use the space. We focus on dependable follow-through and
                  solutions shaped around your real requirements.
                </p>
              </div>

              <ul className="space-y-4">
                {ABOUT_CONTENT.commitmentPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-[#2879C8] mt-0.5 shrink-0" />
                    <span className="text-sm sm:text-base text-[#172B45]/90 leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#164F91] text-white font-display font-semibold text-sm hover:bg-[#2879C8] transition-colors whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#164F91]/25 bg-white text-[#172B45] font-display font-semibold text-sm hover:border-[#164F91] transition-colors whitespace-nowrap"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-xl overflow-hidden border border-[#164F91]/12 shadow-[0_14px_40px_rgba(23,43,69,0.08)]">
                <SmartImage
                  src={IMAGES.modificationFabrication}
                  alt="Workshop steel fabrication and container modification craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

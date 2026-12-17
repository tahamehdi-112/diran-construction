import {useEffect, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {ArrowRight, Check} from 'lucide-react';
import {
  COMPANY_INFO,
  IMAGES,
  SERVICE_PROJECTS,
  SERVICES_CATALOG,
} from '../data/siteContent';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import {Reveal} from '../components/Reveal';
import CtaSection from '../components/CtaSection';

type FilterCategory = 'all' | 'supply' | 'fabrication' | 'modular';

const FILTER_TABS: {id: FilterCategory; label: string}[] = [
  {id: 'all', label: 'All Services'},
  {id: 'supply', label: 'Supply & Logistics'},
  {id: 'fabrication', label: 'Modification & Fabrication'},
  {id: 'modular', label: 'Modular Structures'},
];

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const location = useLocation();

  useEffect(() => {
    document.title =
      'Our Services | Diran Container Services (SMC-Private) Limited';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      setActiveFilter('all');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'center'});
        }
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((s) => s.category === activeFilter);

  return (
    <>
      <PageHero
        kicker={`${COMPANY_INFO.shortName} · Capabilities`}
        title="Our Services"
        subtitle="Explore Our Container Solutions and Discover the Possibilities."
        backgroundImage={IMAGES.shippingSupply}
        backgroundAlt="Stacked corporate blue and slate shipping containers"
      />

      {/* Interactive Category Filter Toolbar */}
      <section className="bg-[#F4F7FB] border-b border-[#164F91]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Showing{' '}
            <span className="font-semibold text-[#172B45] tabular-nums">
              {filteredServices.length}
            </span>{' '}
            service categories tailored for commercial, site, and custom builds.
          </p>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-lg border border-[#164F91]/12"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2879C8] ${
                    active
                      ? 'bg-[#164F91] text-white shadow-xs'
                      : 'text-[#172B45]/75 hover:text-[#164F91] hover:bg-[#F4F7FB]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alternating Service Showcase Sections */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {filteredServices.map((service, index) => {
            const imageFirst = index % 2 === 0;
            return (
              <Reveal
                key={service.id}
                className="scroll-mt-28"
              >
                <article
                  id={service.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
                >
                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="h-full min-h-[300px] lg:min-h-[400px] rounded-xl overflow-hidden border border-[#164F91]/12 shadow-[0_14px_38px_rgba(23,43,69,0.08)] group">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-center space-y-6 ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-slate-500">
                        <span className="font-semibold text-[#2879C8] tabular-nums">
                          {service.index}
                        </span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span>{service.categoryLabel}</span>
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                      {service.detailedDescription}
                    </p>

                    <div className="pt-2 space-y-3 border-t border-[#164F91]/10">
                      <p className="text-xs font-semibold text-[#172B45] pt-2">
                        Key Focus Areas
                      </p>
                      <ul className="space-y-2.5">
                        {service.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="w-5 h-5 rounded-md bg-[#F4F7FB] border border-[#164F91]/15 flex items-center justify-center mt-0.5 shrink-0">
                              <Check className="w-3.5 h-3.5 text-[#164F91]" />
                            </span>
                            <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Link
                        to="/contact"
                        state={{subject: `Inquiry: ${service.title}`}}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#164F91] text-white font-display font-semibold text-sm hover:bg-[#2879C8] hover:translate-y-[-1px] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2879C8]"
                      >
                        <span>Contact for Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section
        id="project-gallery"
        className="scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#F4F7FB] border-t border-[#164F91]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-sm font-semibold text-[#2879C8] mb-3">
              Work in Progress &amp; On-Site Details
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B45] tracking-tight text-balance">
              Project Gallery
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Browse real site photographs showing modular construction,
              structural assembly, interior work, and project logistics. Have a
              similar requirement? Contact us to discuss your plans.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICE_PROJECTS.map((project) => (
              <Reveal key={project.id}>
                <article
                  id={project.id}
                  className="scroll-mt-28 h-full bg-white rounded-xl border border-[#164F91]/10 overflow-hidden flex flex-col group hover:border-[#2879C8]/40 hover:shadow-[0_14px_34px_rgba(22,79,145,0.09)] transition-all duration-300"
                >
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
                    <h3 className="font-display text-lg font-bold text-[#172B45] group-hover:text-[#164F91] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {project.description}
                    </p>
                    <Link
                      to="/contact"
                      state={{subject: `Project inquiry: ${project.title}`}}
                      className="mt-5 pt-4 border-t border-[#164F91]/8 inline-flex items-center gap-2 text-sm font-semibold text-[#164F91] group-hover:text-[#2879C8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2879C8]"
                    >
                      <span>Discuss a Similar Project</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        heading="Need a Tailored Container Configuration?"
        text="Share your site location, intended application, and layout preferences with our team for practical guidance."
        buttonLabel="Request a Quote"
      />
    </>
  );
}

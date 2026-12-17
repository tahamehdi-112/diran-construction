import {Link} from 'react-router-dom';
import {Mail, MapPin, Phone} from 'lucide-react';
import {COMPANY_INFO, SERVICES_CATALOG} from '../data/siteContent';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#172B45] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <span className="inline-flex items-center justify-center bg-white rounded-md px-2.5 py-1.5 shadow-sm">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="Diran Container Services Logo"
                  className="h-10 w-auto object-contain"
                />
              </span>
              <div className="leading-tight">
                <p className="font-display font-bold text-lg text-white">
                  {COMPANY_INFO.shortName}
                </p>
                <p className="text-xs text-[#75B9ED] font-medium">
                  (SMC-Private) Limited
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Delivering reliable container services, structural modifications,
              fabrication, and modular container solutions tailored to your
              project requirements in Gilgit and beyond.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-slate-300 hover:text-[#75B9ED] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-slate-300 hover:text-[#75B9ED] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-slate-300 hover:text-[#75B9ED] transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-300 hover:text-[#75B9ED] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_CATALOG.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-300 hover:text-[#75B9ED] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#75B9ED] mt-0.5 shrink-0" />
                <div className="space-y-1 tabular-nums">
                  <div>
                    <a
                      href={COMPANY_INFO.phones[0].href}
                      className="hover:text-white transition-colors"
                    >
                      {COMPANY_INFO.phones[0].display}
                    </a>
                  </div>
                  <div>
                    <a
                      href={COMPANY_INFO.phones[1].href}
                      className="hover:text-white transition-colors"
                    >
                      {COMPANY_INFO.phones[1].display}
                    </a>
                  </div>
                  <div>
                    <a
                      href={COMPANY_INFO.telephone.href}
                      className="hover:text-white transition-colors"
                    >
                      Tel: {COMPANY_INFO.telephone.display}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#75B9ED] mt-0.5 shrink-0" />
                <a
                  href={COMPANY_INFO.email.href}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email.display}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#75B9ED] mt-0.5 shrink-0" />
                <span className="leading-relaxed">{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Chief Executive: {COMPANY_INFO.chiefExecutive} · Gilgit, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}

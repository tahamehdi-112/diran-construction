import {useEffect, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, X, ArrowRight} from 'lucide-react';
import {COMPANY_INFO} from '../data/siteContent';

const NAV_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'About Us', to: '/about'},
  {label: 'Services', to: '/services'},
  {label: 'Contact Us', to: '/contact'},
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_28px_rgba(23,43,69,0.08)] border-b border-[#164F91]/10'
          : 'bg-gradient-to-b from-[#172B45]/80 via-[#172B45]/45 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup (Single-line wordmark + faithful original logo) */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2879C8] rounded-md"
          aria-label="Diran Container Services Home"
        >
          <span className="inline-flex items-center justify-center bg-white rounded-md px-2 py-1 shadow-xs border border-[#164F91]/10">
            <img
              src={COMPANY_INFO.logoPath}
              alt="Diran Container Services Logo"
              className="h-8 lg:h-9 w-auto object-contain"
            />
          </span>
          <span
            className={`font-display font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 transition-colors duration-200 ${
              scrolled || mobileOpen ? 'text-[#172B45]' : 'text-white'
            }`}
          >
            {COMPANY_INFO.shortName}
          </span>
        </Link>

        {/* Zone 2: Primary Text Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2879C8] ${
                  scrolled
                    ? active
                      ? 'text-[#164F91] font-semibold'
                      : 'text-[#172B45]/80 hover:text-[#164F91]'
                    : active
                      ? 'text-white font-semibold'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{type: 'spring', stiffness: 360, damping: 30}}
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full ${
                      scrolled ? 'bg-[#164F91]' : 'bg-[#75B9ED]'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B9ED] ${
              scrolled
                ? 'bg-[#164F91] text-white hover:bg-[#2879C8] shadow-sm'
                : 'bg-[#2879C8] text-white hover:bg-[#75B9ED] hover:text-[#172B45] shadow-md'
            }`}
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#2879C8] ${
              scrolled || mobileOpen
                ? 'text-[#172B45] hover:bg-[#F4F7FB]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden overflow-hidden bg-white border-t border-[#164F91]/10 shadow-xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-4 py-5 flex flex-col gap-1.5"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`min-h-[44px] px-4 py-2.5 rounded-lg text-base font-medium flex items-center justify-between transition-colors ${
                      active
                        ? 'bg-[#F4F7FB] text-[#164F91] font-semibold'
                        : 'text-[#172B45] hover:bg-[#F4F7FB]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="text-xs font-semibold text-[#2879C8]">
                        Current
                      </span>
                    )}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#164F91]/10">
                <Link
                  to="/contact"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#164F91] text-white font-semibold text-base hover:bg-[#2879C8] transition-colors"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

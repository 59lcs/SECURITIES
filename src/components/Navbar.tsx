import React, {useState, useEffect} from 'react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BrandLogo} from './BrandLogo';

interface NavbarProps {
  onRequestQuote: (serviceTitle?: string) => void;
}

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About Us', href: '#about'},
  {label: 'Security Services', href: '#security-services'},
  {label: 'Logistics Services', href: '#logistics-services'},
  {label: 'Our Team', href: '#team'},
  {label: 'Industries', href: '#industries'},
  {label: 'Contact Us', href: '#contact'},
];

export const Navbar: React.FC<NavbarProps> = ({onRequestQuote}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#071B33]/98 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-[#071B33] border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F] rounded-md shrink-0"
          aria-label="RAMDEHL GOBAL SECURUTIES Home"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative py-1 text-[13px] font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#D6A84F] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onRequestQuote()}
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#D6A84F] px-4 py-2 text-xs font-bold tracking-wide text-[#071B33] hover:bg-[#E0B764] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>GET A QUOTE</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="xl:hidden border-t border-white/10 bg-[#071B33] px-4 py-5 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D6A84F]/60" aria-hidden="true" />
                </a>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onRequestQuote();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#D6A84F] px-5 py-3 text-sm font-bold text-[#071B33] hover:bg-[#E0B764] transition-colors cursor-pointer"
                >
                  <span>GET A QUOTE</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

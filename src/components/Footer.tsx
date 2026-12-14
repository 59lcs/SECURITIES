import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Facebook,
  Globe,
} from 'lucide-react';
import {BrandLogo} from './BrandLogo';
import {
  COMPANY_INFO,
  SECURITY_SERVICES,
  LOGISTICS_SERVICES,
} from '../data/companyData';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({onOpenLegal}) => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <footer className="bg-[#071B33] text-slate-300 border-t border-[#D6A84F]/25">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Delivering dependable security services and integrated logistics
              solutions designed to protect people, businesses, assets, and
              commercial operations in Durban, South Africa.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                aria-label="Connect via LinkedIn enquiry"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#D6A84F] hover:text-[#D6A84F] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                aria-label="Connect via Facebook enquiry"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#D6A84F] hover:text-[#D6A84F] transition-colors"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#home');
                }}
                aria-label="RAMDEHL GOBAL SECURUTIES Portal"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#D6A84F] hover:text-[#D6A84F] transition-colors"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#D6A84F] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                {label: 'Home', href: '#home'},
                {label: 'About Us', href: '#about'},
                {label: 'Our Team', href: '#team'},
                {label: 'Why Choose Us', href: '#why-choose-us'},
                {label: 'Industries', href: '#industries'},
                {label: 'Contact Us', href: '#contact'},
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="hover:text-[#D6A84F] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Security Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#D6A84F] uppercase">
              Security Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {SECURITY_SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#security-services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#security-services');
                    }}
                    className="hover:text-[#D6A84F] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Logistics Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#D6A84F] uppercase">
              Logistics Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {LOGISTICS_SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#logistics-services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#logistics-services');
                    }}
                    className="hover:text-[#D6A84F] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#D6A84F] uppercase">
              Durban Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A84F]"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.shortLocation}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A84F]"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono text-xs hover:text-[#D6A84F] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A84F]"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="break-all text-xs hover:text-[#D6A84F] transition-colors"
                >
                  {COMPANY_INFO.emailDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights
            reserved. {COMPANY_INFO.location}.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#D6A84F] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#D6A84F] transition-colors cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

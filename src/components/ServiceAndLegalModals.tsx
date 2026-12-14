import React, {useEffect} from 'react';
import {X, CheckCircle2, ArrowRight, Shield, Truck} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {ServiceItem, COMPANY_INFO} from '../data/companyData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onRequestQuote,
}) => {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
            onClick={onClose}
            className="fixed inset-0 bg-[#071B33]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.97, y: 8}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#071B33] px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D6A84F] text-[#071B33]">
                  {service.category === 'security' ? (
                    <Shield className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#D6A84F] uppercase">
                    {service.category === 'security'
                      ? 'Security Division'
                      : 'Logistics Division'}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-display text-lg font-bold text-white"
                  >
                    {service.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="flex h-10 w-10 items-center justify-center rounded-md text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-sm leading-relaxed text-slate-700">
                {service.fullOverview}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-bold tracking-wider text-[#071B33] uppercase">
                  Key Operational Deliverables
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C4953C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] rounded-md border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestQuote(service.title);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#D6A84F] px-5 py-2 text-xs font-bold text-[#071B33] hover:bg-[#E0B764] transition-colors cursor-pointer"
                >
                  <span>Request Quote for {service.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({type, onClose}) => {
  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);

  return (
    <AnimatePresence>
      {type && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
            onClick={onClose}
            className="fixed inset-0 bg-[#071B33]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.97, y: 8}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#071B33] px-6 py-5 text-white">
              <h3 id="legal-modal-title" className="font-display text-lg font-bold">
                {type === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal notice"
                className="flex h-10 w-10 items-center justify-center rounded-md text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-4 overflow-y-auto p-6 text-sm leading-relaxed text-slate-700">
              {type === 'privacy' ? (
                <>
                  <p>
                    <strong className="text-[#071B33]">{COMPANY_INFO.name}</strong>{' '}
                    respects client confidentiality and processes enquiry data
                    submitted through this website solely for preparing security
                    and logistics service quotations and responding to client
                    communications in Durban, South Africa.
                  </p>
                  <p>
                    Contact information provided in our enquiry form (name,
                    company name, email address, phone number, and operational
                    requirements) is handled in accordance with applicable
                    South African data protection principles (POPIA) and is
                    never sold to third parties.
                  </p>
                  <p>
                    This site embeds Google Maps Platform mapping features. Use
                    of embedded maps is subject to the{' '}
                    <a
                      href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#071B33] underline hover:text-[#C4953C]"
                    >
                      Google Privacy Policy
                    </a>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Information presented on this website describes the security
                    and logistics capabilities of{' '}
                    <strong className="text-[#071B33]">{COMPANY_INFO.name}</strong>{' '}
                    in {COMPANY_INFO.location}. Formal service deployments,
                    SLAs, and freight carriage engagements are governed by
                    executed written service agreements.
                  </p>
                  <p>
                    Quotations submitted via this website are preliminary
                    assessments subject to site inspection, risk evaluation, and
                    route scheduling confirmation.
                  </p>
                  <p>
                    This application integrates Google Maps Platform mapping
                    services; by using the interactive map, users are bound by
                    the{' '}
                    <a
                      href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#071B33] underline hover:text-[#C4953C]"
                    >
                      Google Maps / Google Earth Additional Terms of Service
                    </a>
                    .
                  </p>
                </>
              )}
            </div>

            <div className="flex justify-end border-t border-slate-100 px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-md bg-[#071B33] px-5 py-2 text-xs font-bold text-white hover:bg-[#0D2747] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

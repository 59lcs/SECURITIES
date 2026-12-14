import React, {useState} from 'react';
import {
  Briefcase,
  ShoppingBag,
  HardHat,
  Factory,
  Warehouse,
  Building,
  CalendarCheck,
  Truck,
  ArrowRight,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import {motion} from 'motion/react';
import {
  WHY_CHOOSE_US,
  INDUSTRIES_WE_SERVE,
  IndustryItem,
} from '../data/companyData';

interface WhyChooseAndIndustriesProps {
  onRequestQuote: (prefillTopic?: string) => void;
  onTalkToTeam: () => void;
}

const industryIconMap = {
  Briefcase,
  ShoppingBag,
  HardHat,
  Factory,
  Warehouse,
  Building,
  CalendarCheck,
  Truck,
};

export const WhyChooseAndIndustries: React.FC<WhyChooseAndIndustriesProps> = ({
  onRequestQuote,
  onTalkToTeam,
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem>(
    INDUSTRIES_WE_SERVE[0]
  );

  return (
    <>
      {/* Why Choose Us — Deep Navy & Gold Section */}
      <section id="why-choose-us" className="bg-[#071B33] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D6A84F] uppercase">
              Why Choose RAMDEHL GOBAL SECURUTIES
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Built on Integrity, Precision, and Operational Discipline
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Businesses across Durban partner with us because we align
              vigilant protection with dependable logistics coordination under
              one accountable standard.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-white/10 bg-[#0D2747]/70 p-7 transition-colors duration-200 hover:border-[#D6A84F]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#D6A84F] tabular-nums">
                    {item.number}
                  </span>
                  <ShieldCheck
                    className="h-5 w-5 text-[#D6A84F]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section id="industries" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#C4953C] uppercase">
                Sector Coverage
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#071B33] sm:text-4xl [text-wrap:balance]">
                Industries We Serve
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Select any sector below to review how our security and logistics
                divisions combine to protect your operations.
              </p>
            </div>
          </div>

          {/* Interactive 8-Sector Grid */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_WE_SERVE.map((industry) => {
              const Icon = industryIconMap[industry.iconName];
              const isActive = selectedIndustry.id === industry.id;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setSelectedIndustry(industry)}
                  aria-pressed={isActive}
                  className={`group flex flex-col items-start rounded-xl border p-6 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#071B33] ${
                    isActive
                      ? 'border-[#071B33] bg-[#071B33] text-white shadow-md'
                      : 'border-slate-200 bg-[#F4F6F8] text-[#151B25] hover:border-[#D6A84F] hover:bg-white'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#D6A84F] text-[#071B33]'
                        : 'bg-white text-[#071B33] border border-slate-200 group-hover:border-[#D6A84F]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold">
                    {industry.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isActive ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {industry.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Sector Deployment Brief Panel */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-[#F4F6F8] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-3 lg:max-w-3xl">
                <p className="text-xs font-bold tracking-[0.14em] text-[#C4953C] uppercase">
                  Sector Operational Profile · {selectedIndustry.title}
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="text-xs font-bold text-[#071B33] uppercase">
                      Security Scope
                    </div>
                    <p className="mt-1 text-sm text-slate-700">
                      {selectedIndustry.securityFocus}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#071B33] uppercase">
                      Logistics Scope
                    </div>
                    <p className="mt-1 text-sm text-slate-700">
                      {selectedIndustry.logisticsFocus}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onRequestQuote(`Combined Security & Logistics — ${selectedIndustry.title}`)
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#071B33] px-5 py-3 text-xs font-bold tracking-wider text-white hover:bg-[#0D2747] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F]"
              >
                <span>Request Sector Proposal</span>
                <ArrowRight className="h-4 w-4 text-[#D6A84F]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Call-To-Action Banner */}
      <section className="relative overflow-hidden bg-[#151B25] py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(214,168,79,0.45), transparent 55%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              YOUR SAFETY AND OPERATIONS DESERVE THE BEST.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-300">
              Partner with RAMDEHL GOBAL SECURUTIES for professional security and
              logistics solutions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onTalkToTeam}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F]"
            >
              <PhoneCall className="h-4 w-4 text-[#D6A84F]" aria-hidden="true" />
              <span>TALK TO OUR TEAM</span>
            </button>

            <button
              type="button"
              onClick={() => onRequestQuote()}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#D6A84F] px-6 py-3 text-sm font-bold text-[#071B33] hover:bg-[#E0B764] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>REQUEST A QUOTE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

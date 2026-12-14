import React, {useState} from 'react';
import {motion} from 'motion/react';
import {ShieldCheck, Truck, Clock, ArrowRight, ChevronDown} from 'lucide-react';
import {HERO_HIGHLIGHTS} from '../data/companyData';

interface HeroSectionProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
}

const highlightIcons = {
  ShieldCheck,
  Truck,
  Clock,
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onRequestQuote,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleHighlightClick = (targetId: string) => {
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section id="home" className="relative bg-[#F4F6F8] pb-16 lg:pb-20">
      {/* Main Hero Canvas */}
      <div className="relative overflow-hidden bg-[#071B33] text-white">
        {/* Background Visual Layer */}
        <div className="absolute inset-0">
          {!heroImgFailed ? (
            <img
              src="/src/assets/images/hero_security_logistics_1797243057439.jpg"
              alt="RAMDEHL GOBAL SECURUTIES patrol vehicle, uniformed corporate security officer, and commercial freight fleet in Durban"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover object-center opacity-55"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#071B33] via-[#0D2747] to-[#151B25]" />
          )}
          {/* Measured Contrast Scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071B33]/96 via-[#071B33]/82 to-[#071B33]/40"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#071B33] via-transparent to-[#071B33]/35"
            aria-hidden="true"
          />
        </div>

        {/* Hero Copy Container */}
        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-28 sm:px-6 sm:pt-20 sm:pb-36 lg:px-8 lg:pt-24 lg:pb-44">
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#D6A84F] uppercase">
              Durban, South Africa · Security &amp; Logistics Command
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              PROTECTING YOUR WORLD. POWERING YOUR LOGISTICS.
            </h1>

            <p className="mt-5 text-lg sm:text-xl font-medium text-[#D6A84F] leading-snug">
              Your Trusted Partner in Professional Security and Logistics Solutions.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200/95">
              At RAMDEHL GOBAL SECURUTIES, we deliver dependable security and
              logistics solutions designed to protect people, businesses, assets,
              and operations. Based in Durban, South Africa, we are committed to
              providing professional services with integrity, precision, and
              excellence.
            </p>

            {/* CTA Decision Pair */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#D6A84F] px-6 py-3 text-sm font-bold tracking-wide text-[#071B33] shadow-md hover:bg-[#E0B764] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>REQUEST A QUOTE</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-sm hover:bg-white/15 hover:border-white/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F]"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Overlapping Key Service Highlight Cards */}
      <div className="relative z-10 mx-auto -mt-16 sm:-mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HERO_HIGHLIGHTS.map((item, idx) => {
            const Icon = highlightIcons[item.iconName];
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleHighlightClick(item.targetSection)}
                initial={{opacity: 0, y: 16}}
                animate={{opacity: 1, y: 0}}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 text-left shadow-lg transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#071B33]"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#071B33] text-[#D6A84F] transition-colors duration-200 group-hover:bg-[#D6A84F] group-hover:text-[#071B33]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-display text-lg font-bold tracking-tight text-[#071B33]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#071B33] group-hover:text-[#C4953C] transition-colors">
                  <span>View Division</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, {useState, useEffect, useRef} from 'react';
import {Shield, Truck, Compass, CheckCircle2} from 'lucide-react';
import {motion, useInView} from 'motion/react';
import {VERIFIED_METRICS, COMMAND_DIVISIONS} from '../data/companyData';

const AnimatedMetricValue: React.FC<{value: string}> = ({value}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, {once: true, margin: '-40px'});
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const numericMatch = value.match(/^(\d+)$/);
    if (!numericMatch) {
      setDisplay(value);
      return;
    }
    const target = parseInt(numericMatch[1], 10);
    const padLength = value.length;
    const duration = 550;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplay(String(current).padStart(padLength, '0'));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {display}
    </span>
  );
};

export const AboutAndTeamSection: React.FC = () => {
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const divisionIcons = {
    'security-command': Shield,
    'fleet-coordination': Truck,
    'risk-advisory': Compass,
  };

  return (
    <>
      {/* About The Company */}
      <section id="about" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Left Image Frame */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-slate-200 bg-[#071B33]">
                {!aboutImgFailed ? (
                  <img
                    src="/src/assets/images/about_corporate_operations_1797243058512.jpg"
                    alt="RAMDEHL GOBAL SECURUTIES operations directors coordinating security and port logistics in Durban"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgFailed(true)}
                    className="h-full w-full object-cover object-center lg:h-full"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071B33] to-[#0D2747] p-8 text-center text-white">
                    <Shield className="h-12 w-12 text-[#D6A84F]" aria-hidden="true" />
                    <p className="mt-4 font-display text-lg font-semibold">
                      Durban Operations Command
                    </p>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B33]/90 via-[#071B33]/40 to-transparent p-6"
                  aria-hidden="true"
                >
                  <p className="text-xs font-semibold tracking-wider text-[#D6A84F] uppercase">
                    Durban, KwaZulu-Natal
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Integrated Security Dispatch &amp; Port Corridor Logistics
                  </p>
                </div>
              </div>
            </div>

            {/* Right Narrative Content */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#C4953C] uppercase">
                About RAMDEHL GOBAL SECURUTIES
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#071B33] sm:text-4xl [text-wrap:balance]">
                PROTECTING BUSINESSES. CONNECTING OPPORTUNITIES.
              </h2>

              <p className="mt-6 text-base leading-relaxed text-slate-600">
                RAMDEHL GOBAL SECURUTIES is committed to delivering professional
                security and logistics solutions in Durban, South Africa. Our
                focus is on providing dependable services that support business
                continuity, asset protection, operational efficiency, and customer
                confidence.
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                By uniting disciplined physical security personnel with structured
                freight and warehouse coordination, we eliminate the operational
                gaps that expose commercial cargo, facilities, and teams to
                preventable disruption.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2">
                {[
                  'Unified Durban security and freight coordination',
                  'Accountable site governance and cargo handovers',
                  'Structured 24/7 operational escalation readiness',
                  'Tailored protection for commercial and industrial clients',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C4953C]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#151B25]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Verified Service Scope Strip (Strictly Grounded Operational Figures) */}
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label} className="bg-[#F4F6F8] p-7">
                <div className="font-display text-3xl font-bold text-[#071B33] sm:text-4xl">
                  <AnimatedMetricValue value={metric.value} />
                </div>
                <div className="mt-2 text-sm font-bold text-[#151B25]">
                  {metric.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team / Operational Command Structure */}
      <section id="team" className="border-y border-slate-200 bg-[#F4F6F8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C4953C] uppercase">
              Our Team &amp; Command Structure
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#071B33] sm:text-4xl [text-wrap:balance]">
              Disciplined Specialists Across Security and Logistics
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every engagement in Durban is led by coordinated operational teams
              spanning uniformed site supervision, mobile patrol units, and
              freight dispatch specialists.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMMAND_DIVISIONS.map((division, index) => {
              const Icon =
                divisionIcons[division.id as keyof typeof divisionIcons] || Shield;
              return (
                <motion.div
                  key={division.id}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-40px'}}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#071B33] text-[#D6A84F]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#071B33]">
                      {division.role}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#C4953C]">
                      {division.focus}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {division.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

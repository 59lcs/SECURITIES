import React from 'react';
import {Shield, Truck} from 'lucide-react';
import {
  SECURITY_SERVICES,
  LOGISTICS_SERVICES,
  ServiceItem,
} from '../data/companyData';
import {ServiceCard} from './ServiceCard';

interface ServicesSectionsProps {
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesSections: React.FC<ServicesSectionsProps> = ({
  onSelectService,
}) => {
  return (
    <>
      {/* Security Services Section */}
      <section id="security-services" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#C4953C] uppercase">
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>Security Division</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#071B33] sm:text-4xl [text-wrap:balance]">
                Our Security Services
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Ten specialized protection disciplines engineered to safeguard
                corporate offices, commercial estates, industrial facilities, and
                individuals across Durban.
              </p>
            </div>
            <p className="text-xs font-medium text-slate-500">
              10 Protection Solutions · Click any service for briefing
            </p>
          </div>

          {/* Bento Grid: 2 Featured Photo Cards on Top Row + 8 Precision Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SECURITY_SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onLearnMore={onSelectService}
                featuredLayout={Boolean(service.featured)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Services Section */}
      <section
        id="logistics-services"
        className="border-t border-slate-200 bg-[#F4F6F8] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#C4953C] uppercase">
                <Truck className="h-4 w-4" aria-hidden="true" />
                <span>Logistics Division</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#071B33] sm:text-4xl [text-wrap:balance]">
                Our Logistics Services
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Integrated freight transportation, warehousing, and fleet
                coordination connecting Durban’s commercial corridors with speed
                and cargo accountability.
              </p>
            </div>
            <p className="text-xs font-medium text-slate-500">
              8 Logistics Solutions · Security-Conscious Transit
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {LOGISTICS_SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onLearnMore={onSelectService}
                featuredLayout={Boolean(service.featured)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

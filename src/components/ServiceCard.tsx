import React, {useState} from 'react';
import {
  Building2,
  Store,
  Home,
  Factory,
  Users,
  KeyRound,
  Car,
  Cctv,
  ShieldAlert,
  UserCheck,
  Truck,
  PackageCheck,
  Route,
  Boxes,
  Warehouse,
  Network,
  Navigation,
  ClipboardCheck,
  ArrowRight,
} from 'lucide-react';
import {ServiceItem} from '../data/companyData';

interface ServiceCardProps {
  service: ServiceItem;
  onLearnMore: (service: ServiceItem) => void;
  featuredLayout?: boolean;
}

const iconMap = {
  Building2,
  Store,
  Home,
  Factory,
  Users,
  KeyRound,
  Car,
  Cctv,
  ShieldAlert,
  UserCheck,
  Truck,
  PackageCheck,
  Route,
  Boxes,
  Warehouse,
  Network,
  Navigation,
  ClipboardCheck,
};

const SchematicHeader: React.FC<{
  variant: ServiceItem['schematicVariant'];
  category: ServiceItem['category'];
  Icon: React.ComponentType<{className?: string; 'aria-hidden'?: boolean}>;
}> = ({variant, category, Icon}) => {
  const isSecurity = category === 'security';

  return (
    <div className="relative flex h-36 w-full items-center justify-between overflow-hidden bg-gradient-to-br from-[#071B33] via-[#0B2342] to-[#151B25] px-6">
      {/* Geometric Architectural Grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 400 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${variant}-${category}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#D6A84F"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect
          width="400"
          height="160"
          fill={`url(#grid-${variant}-${category})`}
        />
        {isSecurity ? (
          <path
            d="M320 20L365 38V74C365 104 346 130 320 140C294 130 275 104 275 74V38L320 20Z"
            stroke="#D6A84F"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
        ) : (
          <path
            d="M250 115H330M295 85L330 115L295 145M265 45H355"
            stroke="#D6A84F"
            strokeWidth="1.5"
            strokeOpacity="0.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>

      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-lg border border-[#D6A84F]/40 bg-[#071B33]/90 text-[#D6A84F]">
        <Icon className="h-6 w-6" aria-hidden={true} />
      </div>

      <span className="relative z-10 text-xs font-semibold tracking-[0.12em] text-[#D6A84F]/90 uppercase">
        {isSecurity ? 'Security Protocol' : 'Logistics Operations'}
      </span>
    </div>
  );
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onLearnMore,
  featuredLayout = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = iconMap[service.iconName];
  const hasPhoto = Boolean(service.image) && !imgFailed;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6A84F]/60 hover:shadow-lg ${
        featuredLayout ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Visual Header */}
      {hasPhoto ? (
        <div className="relative h-56 w-full overflow-hidden bg-[#071B33]">
          <img
            src={service.image}
            alt={service.imageAlt || service.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#071B33]/85 via-[#071B33]/25 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6A84F]/40 bg-[#071B33]/90 text-[#D6A84F]">
              <Icon className="h-5 w-5" aria-hidden={true} />
            </div>
            <span className="text-xs font-semibold tracking-wider text-[#D6A84F] uppercase">
              {service.category === 'security'
                ? 'Flagship Protection'
                : 'Core Logistics'}
            </span>
          </div>
        </div>
      ) : (
        <SchematicHeader
          variant={service.schematicVariant}
          category={service.category}
          Icon={Icon}
        />
      )}

      {/* Body Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight text-[#071B33]">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {service.shortDescription}
          </p>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-bold tracking-wider text-[#071B33] uppercase hover:text-[#C4953C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F] rounded-sm"
          >
            <span>Learn More</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
};

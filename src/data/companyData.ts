export type ServiceCategory = 'security' | 'logistics';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullOverview: string;
  deliverables: string[];
  iconName:
    | 'Building2'
    | 'Store'
    | 'Home'
    | 'Factory'
    | 'Users'
    | 'KeyRound'
    | 'Car'
    | 'Cctv'
    | 'ShieldAlert'
    | 'UserCheck'
    | 'Truck'
    | 'PackageCheck'
    | 'Route'
    | 'Boxes'
    | 'Warehouse'
    | 'Network'
    | 'Navigation'
    | 'ClipboardCheck';
  image?: string;
  imageAlt?: string;
  schematicVariant: 'shield' | 'radar' | 'perimeter' | 'fleet' | 'corridor' | 'cargo';
  featured?: boolean;
}

export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  securityFocus: string;
  logisticsFocus: string;
  iconName:
    | 'Briefcase'
    | 'ShoppingBag'
    | 'HardHat'
    | 'Factory'
    | 'Warehouse'
    | 'Building'
    | 'CalendarCheck'
    | 'Truck';
}

export const COMPANY_INFO = {
  name: 'RAMDEHL GOBAL SECURUTIES',
  location: 'Durban, KwaZulu-Natal, South Africa',
  shortLocation: 'Durban, South Africa',
  phoneDisplay: '+27 (0) 31 000 0000',
  phoneHref: 'tel:+27310000000',
  emailDisplay: 'enquiries@ramdehlgobalsecuruties.co.za',
  emailHref: 'mailto:enquiries@ramdehlgobalsecuruties.co.za',
  whatsappNumber: '27310000000',
  whatsappMessage:
    'Hello RAMDEHL GOBAL SECURUTIES, I would like to enquire about your Security and Logistics services in Durban.',
  officeHours: 'Monday – Friday: 07:30 – 17:00 SAST',
  dispatchHours: 'Operations & Security Support: 24 Hours / 7 Days',
  coordinates: {
    lat: -29.8587,
    lng: 31.0218,
  },
} as const;

export const HERO_HIGHLIGHTS = [
  {
    id: 'professional-security',
    title: 'Professional Security',
    description:
      'Reliable protection solutions for businesses, properties, people, and valuable assets.',
    targetSection: '#security-services',
    iconName: 'ShieldCheck' as const,
  },
  {
    id: 'logistics-management',
    title: 'Logistics Management',
    description:
      'Efficient transportation, cargo coordination, and end-to-end logistics support.',
    targetSection: '#logistics-services',
    iconName: 'Truck' as const,
  },
  {
    id: 'support-24-7',
    title: '24/7 Security Support',
    description:
      'Dedicated security operations and responsive support whenever required.',
    targetSection: '#contact',
    iconName: 'Clock' as const,
  },
];

export const VERIFIED_METRICS = [
  {
    value: '24/7',
    label: 'Operations Dispatch',
    detail: 'Continuous security coordination and response readiness across Durban.',
  },
  {
    value: '10',
    label: 'Security Disciplines',
    detail: 'Dedicated protection protocols spanning corporate, industrial, and personal safety.',
  },
  {
    value: '08',
    label: 'Logistics Capabilities',
    detail: 'Coordinated freight, warehousing, cargo management, and commercial distribution.',
  },
  {
    value: '08',
    label: 'Core Industry Sectors',
    detail: 'Tailored operational frameworks serving commercial, industrial, and residential clients.',
  },
];

export const COMMAND_DIVISIONS = [
  {
    id: 'security-command',
    role: 'Security Operations Command',
    focus: 'Site Deployment, Guard Supervision & Rapid Escalation',
    description:
      'Oversees uniformed officer readiness, perimeter protocols, access compliance, and continuous site coordination across Durban commercial and residential estates.',
  },
  {
    id: 'fleet-coordination',
    role: 'Logistics & Fleet Coordination',
    focus: 'Freight Scheduling, Route Integrity & Cargo Handover',
    description:
      'Manages road transport scheduling, loading verification, warehousing intake, and disciplined commercial delivery execution across KwaZulu-Natal corridors.',
  },
  {
    id: 'risk-advisory',
    role: 'Client Risk & Asset Assurance',
    focus: 'Site Assessments, Surveillance Strategy & Continuity',
    description:
      'Works directly with business stakeholders to align physical security posture with supply chain schedules, mitigating vulnerabilities before operations begin.',
  },
];

export const SECURITY_SERVICES: ServiceItem[] = [
  {
    id: 'corporate-security',
    title: 'Corporate Security',
    category: 'security',
    featured: true,
    image: '/src/assets/images/security_corporate_protection_1797243057728.jpg',
    imageAlt:
      'Uniformed corporate security officer stationed inside a modern office lobby',
    shortDescription:
      'Executive reception, access governance, and uniformed protection tailored for corporate headquarters and commercial towers.',
    fullOverview:
      'Our Corporate Security division maintains a composed, authoritative presence across executive offices and multi-tenant business hubs in Durban. Personnel are trained in visitor verification, lobby protocol, and discreet incident prevention.',
    deliverables: [
      'Front-of-house uniformed officers and concierge security',
      'Employee and contractor credential verification',
      'Executive floor access governance and incident logging',
      'Scheduled after-hours building lockup and sweeps',
    ],
    iconName: 'Building2',
    schematicVariant: 'shield',
  },
  {
    id: 'security-patrols',
    title: 'Security Patrols',
    category: 'security',
    featured: true,
    image: '/src/assets/images/security_patrol_monitoring_1797243056900.jpg',
    imageAlt:
      'Corporate security patrol vehicle stationed at a gated industrial park entrance at dusk',
    shortDescription:
      'High-visibility mobile patrols and scheduled perimeter inspections to deter unauthorized activity across commercial sites.',
    fullOverview:
      'Dedicated mobile patrol units conduct structured, unpredictable sweeps across industrial parks, retail precincts, and commercial properties, verifying perimeter integrity and responding promptly to irregular activity.',
    deliverables: [
      'Marked corporate patrol vehicle deterrence',
      'Time-stamped perimeter checkpoint verification',
      'Gatehouse inspection and night-shift support',
      'Immediate escalation coordination with site contacts',
    ],
    iconName: 'Car',
    schematicVariant: 'radar',
  },
  {
    id: 'commercial-property-security',
    title: 'Commercial Property Security',
    category: 'security',
    shortDescription:
      'Comprehensive safeguarding for office parks, retail complexes, and business centres to protect tenants and visitors.',
    fullOverview:
      'We design tailored site security rosters for commercial landlords and property managers, balancing welcoming visitor flow with firm perimeter oversight and asset protection.',
    deliverables: [
      'Loading bay and service entrance monitoring',
      'Tenant safety coordination and emergency drills',
      'Parking precinct supervision and foot patrols',
    ],
    iconName: 'Store',
    schematicVariant: 'perimeter',
  },
  {
    id: 'residential-security',
    title: 'Residential Security',
    category: 'security',
    shortDescription:
      'Discreet, dependable protection for residential estates, gated communities, and private properties.',
    fullOverview:
      'Residential estates require attentive gatehouse discipline paired with courteous resident service. Our teams maintain strict visitor clearance and continuous boundary awareness.',
    deliverables: [
      '24-hour estate gatehouse and visitor clearance',
      'Perimeter wall and pedestrian gate monitoring',
      'Resident safety escort and rapid incident reporting',
    ],
    iconName: 'Home',
    schematicVariant: 'shield',
  },
  {
    id: 'industrial-security',
    title: 'Industrial Security',
    category: 'security',
    shortDescription:
      'Robust perimeter control, stock protection, and shift-gate management for manufacturing plants and industrial yards.',
    fullOverview:
      'Industrial facilities demand disciplined control over heavy vehicle movement, contractor compliance, and high-value equipment storage.',
    deliverables: [
      'Weighbridge and heavy vehicle gate manifests',
      'Shift-change bag and equipment verification',
      'High-value raw material and yard protection',
    ],
    iconName: 'Factory',
    schematicVariant: 'perimeter',
  },
  {
    id: 'event-security',
    title: 'Event Security',
    category: 'security',
    shortDescription:
      'Structured crowd management, VIP access control, and perimeter coordination for corporate and public functions.',
    fullOverview:
      'From executive summits to large hospitality gatherings in Durban, our event security specialists manage ingress, accreditation checks, and calm crowd coordination.',
    deliverables: [
      'Accreditation and VIP zone access screening',
      'Perimeter stewarding and crowd flow guidance',
      'Emergency egress coordination and liaison',
    ],
    iconName: 'Users',
    schematicVariant: 'shield',
  },
  {
    id: 'access-control',
    title: 'Access Control',
    category: 'security',
    shortDescription:
      'Strict entry-point management, visitor logging, and credential verification for sensitive facilities.',
    fullOverview:
      'Control who enters and exits your premises at every shift. We combine disciplined physical gatekeeping with digital sign-in protocols and vehicle inspection.',
    deliverables: [
      'Visitor, contractor, and delivery registration',
      'Vehicle undercarriage and load-bay checks',
      'Restricted-zone key and badge custody control',
    ],
    iconName: 'KeyRound',
    schematicVariant: 'perimeter',
  },
  {
    id: 'cctv-monitoring',
    title: 'CCTV Monitoring',
    category: 'security',
    shortDescription:
      'Vigilant camera oversight and real-time observation protocols supporting proactive incident identification.',
    fullOverview:
      'Continuous visual monitoring strengthens physical guarding by spotting perimeter breaches, unauthorized loitering, and operational hazards early.',
    deliverables: [
      'Dedicated camera feed observation and event logging',
      'Coordinated dispatch of on-site patrol officers',
      'Structured incident footage preservation protocols',
    ],
    iconName: 'Cctv',
    schematicVariant: 'radar',
  },
  {
    id: 'risk-management',
    title: 'Risk Management',
    category: 'security',
    shortDescription:
      'Practical vulnerability assessments, site security planning, and operational continuity strategies.',
    fullOverview:
      'Before deploying personnel or moving cargo, our specialists evaluate site blind spots, lighting gaps, access weaknesses, and transit risks to establish clear mitigation measures.',
    deliverables: [
      'Physical site vulnerability audits and reporting',
      'Standard operating procedures for high-risk zones',
      'Business continuity and incident escalation plans',
    ],
    iconName: 'ShieldAlert',
    schematicVariant: 'shield',
  },
  {
    id: 'personal-protection',
    title: 'Personal Protection',
    category: 'security',
    shortDescription:
      'Discreet close-protection officers and secure movement planning for executives, visiting delegates, and individuals.',
    fullOverview:
      'Trained close-protection personnel deliver calm, low-profile executive protection across airport transfers, corporate engagements, and itinerary movements in Durban and surrounding regions.',
    deliverables: [
      'Close-protection escort for executives and VIPs',
      'Advance venue reconnaissance and route planning',
      'Secure arrival and departure coordination',
    ],
    iconName: 'UserCheck',
    schematicVariant: 'radar',
  },
];

export const LOGISTICS_SERVICES: ServiceItem[] = [
  {
    id: 'freight-transportation',
    title: 'Freight Transportation',
    category: 'logistics',
    featured: true,
    image: '/src/assets/images/logistics_freight_fleet_1797243059781.jpg',
    imageAlt:
      'Commercial freight transport trucks lined up at a coastal distribution loading bay',
    shortDescription:
      'Dependable commercial freight movement engineered for schedule adherence, cargo integrity, and port-to-business reliability.',
    fullOverview:
      'Positioned in South Africa’s premier port city of Durban, RAMDEHL GOBAL SECURUTIES coordinates disciplined freight transportation connecting commercial hubs, industrial yards, and distribution depots.',
    deliverables: [
      'Scheduled point-to-point commercial freight haulage',
      'Sealed load verification and handover documentation',
      'Coordinated port corridor and industrial dispatch',
      'Security-conscious transit oversight on high-value loads',
    ],
    iconName: 'Truck',
    schematicVariant: 'fleet',
  },
  {
    id: 'warehousing-solutions',
    title: 'Warehousing Solutions',
    category: 'logistics',
    featured: true,
    image: '/src/assets/images/logistics_warehouse_cargo_1797243060350.jpg',
    imageAlt:
      'High-bay commercial warehouse with organized racking and logistics supervisors',
    shortDescription:
      'Structured storage oversight, stock intake coordination, and secure facility management for commercial inventory.',
    fullOverview:
      'Our warehousing solutions pair organized inventory staging with integrated perimeter and access security—ensuring goods remain accounted for from arrival through dispatch.',
    deliverables: [
      'Receiving, pallet staging, and manifest checks',
      'Controlled warehouse access and bay security',
      'Order consolidation and dispatch preparation',
      'Structured stock handling protocols',
    ],
    iconName: 'Warehouse',
    schematicVariant: 'cargo',
  },
  {
    id: 'cargo-management',
    title: 'Cargo Management',
    category: 'logistics',
    shortDescription:
      'End-to-end cargo handling oversight, manifest verification, and transit accountability from origin to destination.',
    fullOverview:
      'Every consignment is tracked through documented loading, seal checks, and verified recipient sign-off to reduce shrinkage and transit delays.',
    deliverables: [
      'Pre-departure load reconciliation and seal checks',
      'Chain-of-custody documentation throughout transit',
      'Exception handling and dispatch status updates',
    ],
    iconName: 'PackageCheck',
    schematicVariant: 'cargo',
  },
  {
    id: 'road-logistics',
    title: 'Road Logistics',
    category: 'logistics',
    shortDescription:
      'Reliable regional and local road transport connecting Durban commercial nodes with key trade routes.',
    fullOverview:
      'We execute structured road logistics plans designed around route timing, vehicle readiness, and safe transit corridors.',
    deliverables: [
      'Planned route scheduling across KZN and major corridors',
      'Dedicated and consolidated road freight runs',
      'Driver dispatch briefing and transit monitoring',
    ],
    iconName: 'Route',
    schematicVariant: 'corridor',
  },
  {
    id: 'distribution-services',
    title: 'Distribution Services',
    category: 'logistics',
    shortDescription:
      'Consistent multi-drop and commercial distribution keeping retail, industrial, and B2B supply lines moving.',
    fullOverview:
      'Timely distribution keeps your customers supplied. We manage route sequencing and verified proof-of-delivery across commercial drop points.',
    deliverables: [
      'Multi-stop commercial and retail distribution',
      'Time-window delivery coordination',
      'Signed proof-of-delivery reconciliation',
    ],
    iconName: 'Boxes',
    schematicVariant: 'fleet',
  },
  {
    id: 'supply-chain-support',
    title: 'Supply Chain Support',
    category: 'logistics',
    shortDescription:
      'Operational coordination aligning transport schedules, warehousing intake, and security oversight.',
    fullOverview:
      'By bridging logistics planning with physical security protocols, we eliminate handoff friction across your broader supply chain.',
    deliverables: [
      'Inbound and outbound dock scheduling support',
      'Vendor handover and security gate synchronization',
      'Operational contingency routing assistance',
    ],
    iconName: 'Network',
    schematicVariant: 'corridor',
  },
  {
    id: 'fleet-coordination',
    title: 'Fleet Coordination',
    category: 'logistics',
    shortDescription:
      'Disciplined vehicle scheduling, route oversight, and dispatch communication for optimal fleet readiness.',
    fullOverview:
      'Centralized dispatch oversight keeps vehicles deployed efficiently, minimizing idle turnaround times at loading docks and distribution hubs.',
    deliverables: [
      'Centralized dispatch scheduling and route logs',
      'Pre-trip vehicle safety and readiness checklists',
      'Turnaround coordination at client loading bays',
    ],
    iconName: 'Navigation',
    schematicVariant: 'fleet',
  },
  {
    id: 'commercial-deliveries',
    title: 'Commercial Deliveries',
    category: 'logistics',
    shortDescription:
      'Punctual, accountable business-to-business deliveries tailored to corporate and retail operational hours.',
    fullOverview:
      'Professional delivery crews represent your brand at the receiving dock—handling commercial consignments with care, punctuality, and clear documentation.',
    deliverables: [
      'Direct B2B parcel and palletized consignment delivery',
      'Scheduled receiving bay adherence',
      'Immediate delivery confirmation reporting',
    ],
    iconName: 'ClipboardCheck',
    schematicVariant: 'cargo',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Professional Service Delivery',
    description:
      'Uniformed personnel, disciplined protocols, and executive accountability across every assignment.',
  },
  {
    number: '02',
    title: 'Reliable Operations',
    description:
      'Consistent shift coverage, punctual freight dispatch, and dependable execution you can plan around.',
  },
  {
    number: '03',
    title: 'Customer-Focused Solutions',
    description:
      'Tailored security postures and logistics workflows built around your facility hours and commercial priorities.',
  },
  {
    number: '04',
    title: 'Security-Conscious Approach',
    description:
      'Every transport movement and warehouse handover is guided by active risk awareness and asset protection.',
  },
  {
    number: '05',
    title: 'Efficient Logistics Coordination',
    description:
      'Streamlined scheduling, cargo verification, and route oversight connecting Durban businesses smoothly.',
  },
  {
    number: '06',
    title: 'Commitment to Excellence',
    description:
      'An unwavering focus on integrity, operational precision, and long-term client confidence.',
  },
];

export const INDUSTRIES_WE_SERVE: IndustryItem[] = [
  {
    id: 'corporate-businesses',
    title: 'Corporate Businesses',
    summary:
      'Safeguarding office towers, executive campuses, and sensitive corporate operations with seamless document and asset logistics.',
    securityFocus: 'Lobby reception officers, access control & executive protection',
    logisticsFocus: 'Scheduled inter-office couriers & secure commercial deliveries',
    iconName: 'Briefcase',
  },
  {
    id: 'retail-shopping-centres',
    title: 'Retail and Shopping Centres',
    summary:
      'Maintaining safe, welcoming shopping environments alongside reliable back-of-house stock replenishment.',
    securityFocus: 'Concourse patrols, CCTV monitoring & loading dock security',
    logisticsFocus: 'Timed retail distribution & stock transfer coordination',
    iconName: 'ShoppingBag',
  },
  {
    id: 'construction',
    title: 'Construction',
    summary:
      'Protecting active build sites, machinery, and materials while coordinating heavy supply deliveries.',
    securityFocus: '24/7 perimeter guarding, gate manifests & plant protection',
    logisticsFocus: 'Site material haulage & scheduled equipment transport',
    iconName: 'HardHat',
  },
  {
    id: 'industrial-facilities',
    title: 'Industrial Facilities',
    summary:
      'Structured shift-gate governance, plant protection, and outbound freight dispatch for manufacturing zones.',
    securityFocus: 'Industrial access control, patrols & risk assessments',
    logisticsFocus: 'Raw material intake & outbound industrial freight',
    iconName: 'Factory',
  },
  {
    id: 'warehousing',
    title: 'Warehousing',
    summary:
      'Integrated inventory security and dock coordination protecting high-volume commercial stock.',
    securityFocus: 'Bay monitoring, seal verification & perimeter patrols',
    logisticsFocus: 'Warehousing support, cargo staging & dispatch management',
    iconName: 'Warehouse',
  },
  {
    id: 'residential-estates',
    title: 'Residential Estates',
    summary:
      'Attentive, courteous estate protection keeping residents, guests, and private properties secure.',
    securityFocus: '24/7 gatehouse clearance, patrols & boundary monitoring',
    logisticsFocus: 'Controlled estate courier & service contractor access',
    iconName: 'Building',
  },
  {
    id: 'events-hospitality',
    title: 'Events and Hospitality',
    summary:
      'Composed crowd management, VIP protection, and timely equipment staging for Durban venues.',
    securityFocus: 'Event stewards, VIP protection & accreditation control',
    logisticsFocus: 'Event equipment transport & venue load-in scheduling',
    iconName: 'CalendarCheck',
  },
  {
    id: 'transport-distribution',
    title: 'Transport and Distribution',
    summary:
      'Strengthening fleet hubs and transit corridors with aligned cargo security and dispatch coordination.',
    securityFocus: 'Depot guarding, cargo seal audits & transit risk planning',
    logisticsFocus: 'Fleet coordination, road logistics & hub-to-hub freight',
    iconName: 'Truck',
  },
];

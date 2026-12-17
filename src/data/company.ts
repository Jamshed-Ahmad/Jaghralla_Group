import type {
  BusinessActivity,
  FootprintLocation,
  HistoricalMilestone,
  ValuePrinciple,
} from '@/types';

export const COMPANY_INFO = {
  name: 'Jaghrala Group',
  documentedEntityName: 'A. A. Group',
  relationshipClarification:
    'This website represents Jaghrala Group. The corporate profile, business history, vision, office details, and development portfolio presented across these pages are documented under A. A. Group.',
  legalNote: 'Privately owned real estate and infrastructure development group',
  establishedYear: 1971,
  geography: 'Mumbai and Maharashtra, India',
  collectiveExperienceNote:
    'Key personnel across A. A. Group bring more than 50 years of collective experience in land banking and the local construction industry.',
  hero: {
    eyebrow: 'JAGHRALA GROUP · REAL ESTATE & INFRASTRUCTURE · EST. 1971',
    headline: 'Building on a Legacy. Developing for the Future.',
    subheadline:
      "With roots dating back to 1971, Jaghrala Group represents a legacy of family-led business and involvement in real estate and infrastructure development. Through A. A. Group, this legacy encompasses land development, residential and commercial projects, construction and infrastructure-related activities across Mumbai and Maharashtra.",
    primaryCta: 'Explore Our Projects',
    secondaryCta: 'Our Legacy',
    scrollLabel: 'Discover Our Story',
    image: '/assets/architecture/hero-architecture.jpg',
    imageAlt:
      'Illustrative contemporary architectural tower facade at dusk in warm limestone and anodized bronze',
    imageCaption: 'Illustrative architectural visual — Contemporary Architectural Heritage',
  },
  introduction: {
    eyebrow: 'Company Overview · Jaghrala Group',
    heading: 'A Legacy Rooted in Real Estate Development',
    paragraphs: [
      'Established in 1971 by Suleman Karimad Jagrala, the business began with a focus on making real estate opportunities accessible to the public. In 1989, the next generation continued this family business, building on its foundation and expanding its involvement in real estate and construction.',
      "Today, the group's documented business activities under A. A. Group span land banking, land development, residential and commercial development, building construction and infrastructure development across Mumbai and Maharashtra.",
      'Guided by a commitment to integrity, quality and long-term relationships, the group continues to build on its established business heritage and experience in the real estate sector.',
    ],
    stats: [
      {
        value: '1971',
        label: 'Origin of the Business',
      },
      {
        value: '50+ Years',
        label: 'Collective Industry Experience Among Key Personnel',
      },
    ],
    ctaLabel: 'Discover Jaghrala Group',
  },
  contactDocumented: {
    status: 'pending-client-confirmation' as const,
    statusNotice:
      'Contact details below are documented for A. A. Group in its Corporate Profile PDF and are subject to client confirmation for public launch.',
    officeAddress:
      '109, 1st Floor, Abba Residency, Opp. Railway Station, Jogeshwari (West), Mumbai - 400102',
    telephone: ['022-26797243', '9820756491'],
    email: 'Mr.jaghrala@gmail.com',
  },
};

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    id: 'milestone-1971',
    era: '1971',
    title: 'Foundation of the Enterprise',
    person: 'Suleman Karimad Jagrala',
    summary:
      'Suleman Karimad Jagrala established the business as a proprietorship with the founding objective of providing realty units to the general public.',
    details:
      'This initial chapter established the family enterprise’s long-term commitment to accessible urban housing, dependable execution, and community trust in Mumbai.',
  },
  {
    id: 'milestone-1989',
    era: '1989',
    title: 'Generational Continuation & Sector Expansion',
    person: 'Akbar Suleman Jagrala',
    summary:
      'Akbar Suleman Jagrala, son of Suleman Karimad Jagrala, continued the family business across Mumbai’s infrastructure and real estate sectors.',
    details:
      'Operating through various sister-company concerns, the business expanded its footprint across residential and commercial developments in western and suburban Mumbai.',
  },
  {
    id: 'milestone-present',
    era: 'Present Profile',
    title: 'Contemporary Corporate Stewardship',
    person: 'Munaf A. Jaghrala — Chairman',
    summary:
      'Identified as Chairman in the current A. A. Group corporate profile, Munaf A. Jaghrala oversees corporate affairs, manufacturing coordination, and financial management.',
    details:
      'With more than 15 years of experience in infrastructure and real estate entrepreneurship, his stewardship bridges family-business heritage with modern construction practices.',
  },
];

export const VISION_AND_VALUES = {
  eyebrow: 'Vision & Guiding Principles',
  heading: 'Our Vision. Our Principles.',
  approachSubheading: 'Our Approach',
  approachStatement:
    'A. A. Group’s documented vision (within the Jaghrala Group corporate profile) centers on sustainable business growth achieved by delivering exceptional value for clients, grounded in ethical conduct and enduring construction quality.',
  principles: [
    {
      id: 'sustainable-growth',
      title: 'Sustainable Growth',
      summary:
        'Pursuing measured, long-term institutional growth across residential, commercial, and infrastructure developments.',
    },
    {
      id: 'integrity-ethics',
      title: 'Integrity, Honesty & Fairness',
      summary:
        'Upholding high ethical standards, transparent dealings, and fairness in every relationship with clients, partners, and stakeholders.',
    },
    {
      id: 'quality-craft',
      title: 'Quality-Focused Development',
      summary:
        'Prioritizing sound engineering, durable materials, and attentive execution across both residential and commercial infrastructure.',
    },
    {
      id: 'living-environments',
      title: 'Comfortable & Refined Spaces',
      summary:
        'Creating comfortable, thoughtfully planned residential spaces and dependable commercial environments tailored to end users.',
    },
    {
      id: 'client-value',
      title: 'Exceptional Client Value',
      summary:
        'Delivering enduring utility and lasting property value through disciplined planning and reliable delivery.',
    },
    {
      id: 'continuous-improvement',
      title: 'Customer Satisfaction & Improvement',
      summary:
        'Maintaining a continuous commitment to client satisfaction and steady operational improvement across every project cycle.',
    },
  ] as ValuePrinciple[],
};

export const BUSINESS_ACTIVITIES: BusinessActivity[] = [
  {
    id: 'real-estate-development',
    title: 'Real Estate Development',
    summary:
      'End-to-end conceptualization, planning, and execution of urban real estate developments across Mumbai and Maharashtra.',
  },
  {
    id: 'land-development',
    title: 'Land Development',
    summary:
      'Site preparation, layout planning, and infrastructure readiness transforming land parcels into viable development footprints.',
  },
  {
    id: 'land-banking',
    title: 'Land Banking',
    summary:
      'Strategic long-term land assembly and evaluation informed by decades of familiarity with Mumbai and regional growth corridors.',
  },
  {
    id: 'residential-development',
    title: 'Residential Development',
    summary:
      'Creation of comfortable, well-proportioned residential buildings designed for enduring livability and urban neighbourhood integration.',
  },
  {
    id: 'commercial-development',
    title: 'Commercial Development',
    summary:
      'Development of commercial and hospitality-oriented structures engineered for functional utility and sustained commercial presence.',
  },
  {
    id: 'building-construction',
    title: 'Building Construction',
    summary:
      'Coordinated civil and structural building execution alongside experienced architectural and engineering specialists.',
  },
  {
    id: 'infrastructure-development',
    title: 'Infrastructure Development',
    summary:
      'Participation in foundational building and infrastructure works supporting urban growth across Mumbai and neighbouring regions.',
  },
];

export const GROUP_HISTORY_REFERENCES = [
  'Vadanwala CHS, Malad West',
  'Madhur CHS, Malad West',
  'Live Well CHS, Jogeshwari West',
  'Pakiza CHS, Jogeshwari West',
  'Suleman Arcade',
  'Papillon CHS',
  'Lake Bloom CHS',
  'Silicon Park',
  'Blossom Park',
  'Clifton Hotel',
];

export const GEOGRAPHIC_FOOTPRINT: FootprintLocation[] = [
  {
    id: 'jogeshwari',
    name: 'Jogeshwari',
    region: 'Western Suburbs, Mumbai',
    context: 'Documented location of Suleman Arcade, Blossom Park, and Hotel Clifton.',
  },
  {
    id: 'jogeshwari-west',
    name: 'Jogeshwari West',
    region: 'Western Suburbs, Mumbai',
    context:
      'Referenced in group history (Live Well CHS, Pakiza CHS) and documented corporate office location.',
  },
  {
    id: 'malad-west',
    name: 'Malad West',
    region: 'Western Suburbs, Mumbai',
    context: 'Referenced in group and sister-concern history (Vadanwala CHS, Madhur CHS).',
  },
  {
    id: 'jankalyan-nagar',
    name: 'Jankalyan Nagar',
    region: 'Malad West Corridor, Mumbai',
    context:
      'Documented location of Papillon, Silicon Park Building No. 1, and Silicon Park Building No. 2.',
  },
  {
    id: 'powai',
    name: 'Powai',
    region: 'Central-Eastern Suburbs, Mumbai',
    context: 'Documented location of Lake Bloom.',
  },
  {
    id: 'marol',
    name: 'Marol',
    region: 'Andheri East, Mumbai',
    context: 'Documented location of the Marol development.',
  },
  {
    id: 'taloja',
    name: 'Taloja, Navi Mumbai',
    region: 'Navi Mumbai Region, Maharashtra',
    context: 'Documented location of J Crown.',
  },
];

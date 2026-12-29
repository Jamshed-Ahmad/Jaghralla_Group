import type {
  BusinessActivity,
  FootprintLocation,
  HistoricalMilestone,
  ValuePrinciple,
} from '@/types';

export const COMPANY_INFO = {
  name: 'Jagrala Group',
  documentedEntityName: 'Jagrala Group',
  relationshipClarification:
    'Jagrala Group (also searched as Jaghrala Group) represents a multi-generational real estate and infrastructure enterprise active across Mumbai and Maharashtra since 1971.',
  legalNote: 'Privately owned real estate and infrastructure development group',
  establishedYear: 1971,
  geography: 'Mumbai and Maharashtra, India',
  collectiveExperienceNote:
    'Our key personnel bring more than 50 years of collective experience in land banking and the local construction industry.',
  hero: {
    eyebrow: 'JAGRALA GROUP · REAL ESTATE & INFRASTRUCTURE · EST. 1971',
    headline: 'Building on a Legacy. Developing for the Future.',
    subheadline:
      'With roots dating back to 1971, Jagrala Group represents a legacy of family-led business and involvement in real estate and infrastructure development. Today, our work encompasses land development, residential and commercial projects, construction and infrastructure-related activities across Mumbai and Maharashtra.',
    primaryCta: 'Explore Our Projects',
    secondaryCta: 'Our Legacy',
    scrollLabel: 'Discover Our Story',
    image: '/assets/architecture/hero-architecture.jpg',
    imageAlt:
      'Illustrative contemporary architectural tower facade at dusk in warm limestone and anodized bronze',
    imageCaption: 'Illustrative architectural visual — Contemporary Architectural Heritage',
  },
  introduction: {
    eyebrow: 'Company Overview · Jagrala Group',
    heading: 'A Legacy Rooted in Real Estate Development',
    paragraphs: [
      'Established in 1971 by Suleman Karimad Jagrala, the enterprise was founded with a vision of making real estate opportunities accessible to the public. In 1989, the next generation carried this legacy forward, strengthening its foundation and expanding its involvement in real estate development and construction.',
      'Today, Jagrala Group’s business activities encompass land banking, land development, residential and commercial development, building construction and infrastructure development across Mumbai and Maharashtra.',
      'Guided by integrity, construction quality and a commitment to lasting relationships, Jagrala Group continues to build upon its established heritage, bringing generations of business experience and a forward-looking approach to the evolving real estate landscape.',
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
    ctaLabel: 'Discover Jagrala Group',
  },
  contactDocumented: {
    status: 'pending-client-confirmation' as const,
    statusNotice:
      'Connect with Jagrala Group for project enquiries, business opportunities and further information about our real estate developments.',
    officeAddress:
      'Office No. 103, Orca Heights, Gonsalves Compound, Marve Road, Malad West, Mumbai - 400095',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Office%20No.%20103%2C%20Orca%20Heights%2C%20Gonsalves%20Compound%2C%20Marve%20Road%2C%20Malad%20West%2C%20Mumbai%20-%20400095',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Office%20No.%20103%2C%20Orca%20Heights%2C%20Gonsalves%20Compound%2C%20Marve%20Road%2C%20Malad%20West%2C%20Mumbai%20-%20400095&t=&z=16&ie=UTF8&iwloc=&output=embed',
    telephone: ['9833490858'],
    email: 'jagralagroup@gmail.com',
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/jagrala_group?bqrl=dzJxdGlybDR5MnRm',
    facebook: 'https://www.facebook.com/share/1JA5y11UCK/',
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
    era: 'Present Day',
    title: 'Continuing the Legacy',
    person: 'Mr. Munaf Jaghrala — Chairman',
    summary:
      'Under the Chairmanship of Akbar Suleman Jagrala, Jagrala Group continues to build upon its established business heritage. His responsibilities encompass corporate affairs, manufacturing coordination and financial management, supporting the group’s continued development and long-term business objectives.',
    details:
      'With more than 15 years of experience in infrastructure and real estate entrepreneurship, his stewardship bridges family-business heritage with modern construction practices.',
  },
];

export const VISION_AND_VALUES = {
  eyebrow: 'Vision & Guiding Principles',
  heading: 'Our Vision. Our Principles.',
  approachSubheading: 'Our Approach',
  approachStatement:
    'At Jagrala Group, our vision is to achieve sustainable growth by delivering exceptional value through ethical business practices, enduring construction quality and responsible real estate development. We aspire to create spaces that serve evolving needs while fostering long-term relationships built on trust, integrity and professionalism.',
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
    context: 'Home to Suleman Arcade, Blossom Park, and Hotel Clifton.',
  },
  {
    id: 'jogeshwari-west',
    name: 'Jogeshwari West',
    region: 'Western Suburbs, Mumbai',
    context:
      'Associated with our group history (Live Well CHS, Pakiza CHS) and our corporate office location.',
  },
  {
    id: 'malad-west',
    name: 'Malad West',
    region: 'Western Suburbs, Mumbai',
    context: 'Associated with our group and sister-concern history (Vadanwala CHS, Madhur CHS).',
  },
  {
    id: 'jankalyan-nagar',
    name: 'Jankalyan Nagar',
    region: 'Malad West Corridor, Mumbai',
    context:
      'Location of Papillon, Silicon Park Building No. 1, and Silicon Park Building No. 2.',
  },
  {
    id: 'powai',
    name: 'Powai',
    region: 'Central-Eastern Suburbs, Mumbai',
    context: 'Location of Lake Bloom.',
  },
  {
    id: 'marol',
    name: 'Marol',
    region: 'Andheri East, Mumbai',
    context: 'Location of our Marol development.',
  },
  {
    id: 'taloja',
    name: 'Taloja, Navi Mumbai',
    region: 'Navi Mumbai Region, Maharashtra',
    context: 'Location of J Crown.',
  },
];

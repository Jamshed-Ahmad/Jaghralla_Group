import type { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    id: 'suleman-arcade',
    slug: 'suleman-arcade',
    name: 'Suleman Arcade',
    location: 'Jogeshwari',
    architect: 'Sanjay B. Shah',
    ocYear: 1999,
    sourceCategory: 'Past Projects',
    currentStatus: 'Completed (OC Documented)',
    images: [
      {
        src: '/assets/projects/suleman-arcade.jpg',
        alt: 'Suleman Arcade architectural elevation in Jogeshwari',
        caption: 'Archival architectural visual from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Documented under A. A. Group’s Past Projects in Jogeshwari with architectural design by Sanjay B. Shah and an Occupation Certificate recorded in 1999.',
    featured: true,
    visibility: 'public',
    verificationNotes:
      'All metadata and image verified from Page 6 of A A GROUP - MUNAF A. JAGHRALA.pdf.',
  },
  {
    id: 'papillon',
    slug: 'papillon',
    name: 'Papillon',
    location: 'Jankalyan Nagar',
    architect: 'Salil Thakre',
    ocYear: 2004,
    sourceCategory: 'Past Projects',
    currentStatus: 'Completed (OC Documented)',
    images: [
      {
        src: '/assets/projects/papillon.jpg',
        alt: 'Papillon residential building perspective in Jankalyan Nagar',
        caption: 'Archival architectural visual from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Documented under A. A. Group’s Past Projects in Jankalyan Nagar, designed by architect Salil Thakre with Occupation Certificate recorded in 2004.',
    featured: false,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 6 of company profile PDF (listed as "PAPILON" in brochure visual; "Papillon" in corporate records).',
  },
  {
    id: 'blossom-park',
    slug: 'blossom-park',
    name: 'Blossom Park',
    location: 'Jogeshwari',
    architect: 'Dinesh Dalal & Association',
    ocYear: 2009,
    sourceCategory: 'Past Projects',
    currentStatus: 'Completed (OC Documented)',
    images: [
      {
        src: '/assets/projects/blossom-park.jpg',
        alt: 'Blossom Park development elevation in Jogeshwari',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Documented under Past Projects in Jogeshwari with architectural design by Dinesh Dalal & Association and Occupation Certificate recorded in 2009.',
    featured: true,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 7 of A A GROUP - MUNAF A. JAGHRALA.pdf.',
  },
  {
    id: 'lake-bloom',
    slug: 'lake-bloom',
    name: 'Lake Bloom',
    location: 'Powai',
    architect: 'Anil Kalgutkar',
    ocYear: 2010,
    sourceCategory: 'Past Projects',
    currentStatus: 'Completed (OC Documented)',
    images: [
      {
        src: '/assets/projects/lake-bloom.jpg',
        alt: 'Lake Bloom building elevation in Powai',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Documented under Past Projects in Powai, designed by architect Anil Kalgutkar with an Occupation Certificate recorded in 2010.',
    featured: true,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 7 of A A GROUP - MUNAF A. JAGHRALA.pdf.',
  },
  {
    id: 'silicon-park-1',
    slug: 'silicon-park-1',
    name: 'Silicon Park Building No. 1',
    location: 'Jankalyan Nagar',
    architect: 'Priyang Bhatt (D.P Association)',
    ocYear: 2013,
    sourceCategory: 'Completed Projects',
    currentStatus: 'Completed (OC Documented)',
    images: [
      {
        src: '/assets/projects/silicon-park-1.jpg',
        alt: 'Silicon Park Building No. 1 facade in Jankalyan Nagar',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Documented under Completed Projects in Jankalyan Nagar with architectural design by Priyang Bhatt (D.P Association) and Occupation Certificate recorded in 2013.',
    featured: true,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 8 of A A GROUP - MUNAF A. JAGHRALA.pdf.',
  },
  {
    id: 'silicon-park-2',
    slug: 'silicon-park-2',
    name: 'Silicon Park Building No. 2',
    location: 'Jankalyan Nagar',
    architect: 'Priyang Bhatt',
    ocYear: 2018,
    sourceCategory: 'Completed Projects',
    currentStatus: 'Completed (OC Documented)',
    images: [
      {
        src: '/assets/projects/silicon-park-2.jpg',
        alt: 'Silicon Park Building No. 2 elevation in Jankalyan Nagar',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Documented under Completed Projects in Jankalyan Nagar, designed by Priyang Bhatt with an Occupation Certificate recorded in 2018.',
    featured: false,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 8 of A A GROUP - MUNAF A. JAGHRALA.pdf.',
  },
  {
    id: 'j-crown',
    slug: 'j-crown',
    name: 'J Crown',
    location: 'Taloja, Navi Mumbai',
    architect: 'Sybil & Associates',
    ocYear: null,
    sourceCategory: 'Completed Projects',
    currentStatus: 'Status Pending Client Confirmation',
    images: [
      {
        src: '/assets/projects/j-crown.jpg',
        alt: 'J Crown evening architectural view in Taloja, Navi Mumbai',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Documented under Completed Projects in Taloja, Navi Mumbai with architectural design by Sybil & Associates. Occupation Certificate year is not provided in the company profile.',
    featured: true,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 9 of PDF. OC year is not documented in source profile.',
  },
  {
    id: 'hotel-clifton',
    slug: 'hotel-clifton',
    name: 'Hotel Clifton',
    location: 'Jogeshwari',
    architect: 'Adam Air (Zaman)',
    ocYear: 2020,
    sourceCategory: 'Completed / Running Projects',
    currentStatus: 'Completed (OC Documented)',
    images: [
      {
        src: '/assets/projects/hotel-clifton-day.jpg',
        alt: 'Hotel Clifton daytime tower elevation in Jogeshwari',
        caption: 'Daytime architectural perspective from A. A. Group Corporate Profile',
      },
      {
        src: '/assets/projects/hotel-clifton-night.jpg',
        alt: 'Hotel Clifton illuminated night facade in Jogeshwari',
        caption: 'Evening facade visual from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Grouped in the source corporate profile under Completed / Running Projects in Jogeshwari, designed by Adam Air (Zaman) with an Occupation Certificate recorded in 2020.',
    featured: true,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 10 of PDF (brochure visual spells "Hotel Cliffton"). OC 2020 is documented.',
  },
  {
    id: 'marol',
    slug: 'marol',
    name: 'Marol',
    location: 'Marol, Mumbai',
    architect: 'Ashish Bhatt',
    ocYear: null,
    sourceCategory: 'Completed / Running Projects',
    currentStatus: 'Status Pending Client Confirmation',
    images: [
      {
        src: '/assets/projects/marol.jpg',
        alt: 'Marol development architectural elevation in Marol, Mumbai',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Grouped under Completed / Running Projects in the company profile, located at Marol, Mumbai with architectural design by Ashish Bhatt. Current completion status and OC year await client confirmation.',
    featured: false,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 10 of PDF. Grouped under "Completed / Running Projects"; individual current status pending confirmation.',
  },
  {
    id: 'silicon-park-3',
    slug: 'silicon-park-3',
    name: 'Silicon Park No. 3',
    location: null,
    architect: 'Nilesh Makwana',
    ocYear: null,
    sourceCategory: 'Completed / Running Projects',
    currentStatus: 'Status Pending Client Confirmation',
    images: [
      {
        src: '/assets/projects/silicon-park-3.jpg',
        alt: 'Silicon Park No. 3 high-rise architectural perspective',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Grouped under Completed / Running Projects in the company profile, designed by architect Nilesh Makwana. Specific site location, OC year, and individual completion status are not provided in the source profile.',
    featured: false,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 11 of PDF. Location, OC year, and current completion status pending client confirmation.',
  },
  {
    id: 'orca-heights',
    slug: 'orca-heights',
    name: 'Orca Heights',
    location: null,
    architect: 'Shrikant Vichare',
    ocYear: null,
    sourceCategory: 'Completed / Running Projects',
    currentStatus: 'Status Pending Client Confirmation',
    images: [
      {
        src: '/assets/projects/orca-heights.jpg',
        alt: 'Orca Heights residential tower architectural perspective',
        caption: 'Architectural perspective from A. A. Group Corporate Profile',
      },
    ],
    imageVerificationStatus: 'verified-pdf',
    description:
      'Grouped under Completed / Running Projects in the company profile, designed by architect Shrikant Vichare. Specific site location, OC year, and individual completion status are not provided in the source profile.',
    featured: false,
    visibility: 'public',
    verificationNotes:
      'Verified from Page 11 of PDF. Location, OC year, and current completion status pending client confirmation.',
  },
];

export const PROJECT_CATEGORIES = [
  'All Projects',
  'Past Projects',
  'Completed Projects',
  'Completed / Running Projects',
] as const;

export type ProjectFilterOption = (typeof PROJECT_CATEGORIES)[number];

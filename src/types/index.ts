export type ProjectSourceCategory =
  | 'Past Projects'
  | 'Completed Projects'
  | 'Completed / Running Projects';

export type ProjectVerificationStatus =
  | 'Completed (OC Documented)'
  | 'Running'
  | 'Status Pending Client Confirmation';

export type ImageVerificationStatus =
  | 'verified-pdf'
  | 'placeholder'
  | 'illustrative';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  location: string | null;
  architect: string | null;
  ocYear: number | null;
  sourceCategory: ProjectSourceCategory;
  currentStatus: ProjectVerificationStatus | null;
  images: ProjectImage[];
  imageVerificationStatus: ImageVerificationStatus;
  description: string | null;
  featured: boolean;
  visibility: 'public' | 'internal';
  verificationNotes: string;
}

export interface HistoricalMilestone {
  id: string;
  era: string;
  title: string;
  person: string;
  summary: string;
  details: string;
}

export interface BusinessActivity {
  id: string;
  title: string;
  summary: string;
}

export interface ValuePrinciple {
  id: string;
  title: string;
  summary: string;
}

export interface FootprintLocation {
  id: string;
  name: string;
  region: string;
  context: string;
}

export type LeadershipRoleCategory =
  | 'Founder'
  | 'Chairman'
  | 'Management'
  | 'Team Member';

export interface LeadershipMember {
  id: string;
  roleLabel: string;
  category: LeadershipRoleCategory;
  name: string | null;
  designation: string | null;
  portraitPath: string | null;
  portraitAlt?: string;
  portraitWidth?: number;
  portraitHeight?: number;
  biography: string | null;
  placeholderText: string;
  isFeatured?: boolean;
  displayOrder: number;
}

import type { LeadershipMember } from '@/types';

/**
 * Structured Leadership & Management directory for Jaghrala Group.
 *
 * CLIENT EDITABILITY GUIDE:
 * To update an existing member or add a new member:
 * 1. Set `name` to the member's full name (or `null` to display "To Be Announced").
 * 2. Set `designation` to their official title (or `null` to display "To Be Announced").
 * 3. Add a high-resolution portrait in `public/assets/team/` and set `portraitPath`
 *    (e.g., '/assets/team/munaf-jaghrala.jpg'), or leave `null` for the placeholder frame.
 * 4. Add the approved biography string to `biography`, or leave `null` to show `placeholderText`.
 * 5. Append additional objects to `LEADERSHIP_MEMBERS` to scale the grid automatically.
 */
export const LEADERSHIP_SECTION_META = {
  eyebrow: 'Executive Governance',
  title: 'Our Leadership & Management',
  subtitle:
    'Stewardship guiding Jaghrala Group across real estate development and corporate operations.',
  demoNotice:
    'Demo Presentation: Confirmed leadership records are presented below. Additional biographies, portraits, and designations will be incorporated following client review.',
};

export const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: 'chairman-munaf-jaghrala',
    roleLabel: 'Chairman',
    category: 'Chairman',
    name: 'Mr. Munaf A. Jaghrala',
    designation: 'Chairman',
    portraitPath: null,
    portraitAlt: 'Portrait of Mr. Munaf A. Jaghrala, Chairman of Jaghrala Group',
    biography: null,
    placeholderText: 'Profile Coming Soon',
    isFeatured: true,
    displayOrder: 2,
  },
  {
    id: 'founder',
    roleLabel: 'Founder',
    category: 'Founder',
    name: null,
    designation: 'Founder',
    portraitPath: null,
    biography: null,
    placeholderText: 'Profile Coming Soon',
    isFeatured: false,
    displayOrder: 1,
  },
  {
    id: 'management-mansoor-jaghrala',
    roleLabel: 'Management',
    category: 'Management',
    name: 'Mansoor Jaghrala',
    designation: null,
    portraitPath: null,
    biography: null,
    placeholderText: 'Profile Coming Soon',
    isFeatured: false,
    displayOrder: 3,
  },
  {
    id: 'additional-team-member',
    roleLabel: 'Leadership & Team',
    category: 'Team Member',
    name: null,
    designation: null,
    portraitPath: null,
    biography: null,
    placeholderText: 'Details to Be Announced',
    isFeatured: false,
    displayOrder: 4,
  },
];

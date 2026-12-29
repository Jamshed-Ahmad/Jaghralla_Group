import type { LeadershipMember } from '@/types';

/**
 * Structured Leadership & Management directory for Jagrala Group.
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
    'Stewardship guiding Jagrala Group across real estate development and corporate operations.',
  demoNotice:
    'Executive stewardship guiding Jagrala Group’s real estate, construction, and corporate operations across Mumbai and Maharashtra.',
};

export const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: 'chairman-munaf-jaghrala',
    roleLabel: 'Chairman',
    category: 'Chairman',
    name: 'Mr. Munaf Jaghrala',
    designation: 'Chairman',
    portraitPath: '/assets/team/munaf-jaghrala.jpg',
    portraitAlt: 'Portrait of Mr. Munaf Jaghrala, Chairman of Jagrala Group',
    portraitWidth: 1167,
    portraitHeight: 1348,
    biography:
      'Serving as Chairman of Jagrala Group, Mr. Munaf Jaghrala oversees corporate affairs, manufacturing coordination, and financial management. Bringing more than 15 years of experience in infrastructure and real estate entrepreneurship, his stewardship bridges the family enterprise’s 1971 founding heritage with modern residential, commercial, and infrastructure development across Mumbai and Maharashtra.',
    placeholderText: '',
    isFeatured: true,
    displayOrder: 1,
  },
  {
    id: 'management-mansoor-jaghrala',
    roleLabel: 'Management',
    category: 'Management',
    name: 'Mr. Mansur Jagrala',
    designation: 'Director',
    portraitPath: '/assets/team/mansur-jaghrala.jpg',
    portraitAlt: 'Portrait of Director Mr. Mansur Jagrala, Jagrala Group',
    portraitWidth: 1151,
    portraitHeight: 1366,
    biography: null,
    placeholderText: '',
    isFeatured: false,
    displayOrder: 2,
  },
];

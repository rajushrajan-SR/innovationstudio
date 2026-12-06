/**
 * Studio people. Leave empty until the client supplies verified details.
 * The About page only shows the team section when this list has entries.
 *
 * Example entry:
 * {
 *   name: 'Full name',
 *   role: 'Principal Architect',
 *   bio: 'Two or three sentences supplied or approved by the person.',
 *   credentials: ['B.Arch, College name', 'Council of Architecture registration CA/XXXX/XXXXX'],
 *   photo: import('@/assets/team/name.jpg'), // optional
 * }
 */
export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  credentials?: string[];
};

export const team: TeamMember[] = [];

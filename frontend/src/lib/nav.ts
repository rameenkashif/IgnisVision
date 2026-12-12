import type { components } from '../api/schema';

export type Role = components['schemas']['UserOut']['role'];

export type NavItem = {
  key: string; // i18n: nav.<key>, pages.<key>, help.topics.<help>
  path: string;
  icon: string;
  roles: readonly Role[]; // who may open it (HANDOFF §6)
  menu?: readonly Role[]; // who sees it in the sidebar; default: everyone in `roles`
};

const ALL: readonly Role[] = [
  'admin',
  'incident_commander',
  'field_responder',
  'trainee',
  'training_staff',
];

/** Navigation by role — mirrors the access matrix in HANDOFF §6 (enforced again server-side).
 * Kept short (SRS §3.1.2): Settings sits by the user's name and Help is the ? button on every
 * screen, so neither takes a sidebar slot. */
export const NAV: readonly NavItem[] = [
  { key: 'live', path: '/live', icon: '◉', roles: ['incident_commander', 'admin'] },
  {
    key: 'team',
    path: '/team',
    icon: '☉',
    roles: ['incident_commander', 'admin', 'field_responder'],
  },
  { key: 'capture', path: '/capture', icon: '●', roles: ['incident_commander', 'field_responder'] },
  {
    key: 'analysis',
    path: '/analysis',
    icon: '✎',
    roles: ['incident_commander', 'field_responder'],
  },
  { key: 'reports', path: '/reports', icon: '☰', roles: ['incident_commander', 'admin'] },
  {
    key: 'trainer',
    path: '/trainer',
    icon: '▶',
    roles: ['incident_commander', 'field_responder', 'trainee', 'training_staff'],
  },
  {
    // Reached from the Training page; only admins (who have no Training page) get a menu entry.
    key: 'trainerResults',
    path: '/trainer/results',
    icon: '▤',
    roles: ['admin', 'incident_commander', 'training_staff'],
    menu: ['admin'],
  },
  { key: 'admin', path: '/admin', icon: '◈', roles: ['admin'] },
  { key: 'settings', path: '/settings', icon: '⚙', roles: ALL, menu: [] },
  { key: 'help', path: '/help', icon: '?', roles: ALL, menu: [] },
];

/** Sidebar entries for a role. */
export function navFor(role: Role): NavItem[] {
  return NAV.filter((i) => (i.menu ?? i.roles).includes(role));
}

export function canAccess(role: Role, key: string): boolean {
  return NAV.find((i) => i.key === key)?.roles.includes(role) ?? false;
}

/** Landing screen after sign-in. */
export function homeFor(role: Role): string {
  switch (role) {
    case 'incident_commander':
    case 'admin':
      return '/live';
    case 'field_responder':
      return '/capture';
    default:
      return '/trainer';
  }
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

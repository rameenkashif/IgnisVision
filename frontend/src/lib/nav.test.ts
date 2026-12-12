import { canAccess, homeFor, navFor, type Role } from './nav';

const keys = (r: Role) => navFor(r).map((i) => i.key);
const ROLES: Role[] = [
  'admin',
  'incident_commander',
  'field_responder',
  'trainee',
  'training_staff',
];

describe('navigation by role (HANDOFF §6, kept short per SRS §3.1)', () => {
  it('commander sees operations and training', () => {
    expect(keys('incident_commander')).toEqual([
      'live',
      'team',
      'capture',
      'analysis',
      'reports',
      'trainer',
    ]);
  });

  it('responder gets team/capture/analysis/trainer, no dashboard or records', () => {
    expect(keys('field_responder')).toEqual(['team', 'capture', 'analysis', 'trainer']);
  });

  it('trainee and training staff see only training', () => {
    expect(keys('trainee')).toEqual(['trainer']);
    expect(keys('training_staff')).toEqual(['trainer']);
  });

  it('admin gets administration, read-only ops views and trainee results', () => {
    expect(keys('admin')).toEqual(['live', 'team', 'reports', 'trainerResults', 'admin']);
  });

  it('Settings and Help stay reachable for every role, outside the menu', () => {
    ROLES.forEach((r) => {
      expect(keys(r)).not.toContain('settings');
      expect(canAccess(r, 'settings')).toBe(true);
      expect(canAccess(r, 'help')).toBe(true);
    });
  });

  it('trainee results open from the Training page for commanders and training staff', () => {
    expect(canAccess('incident_commander', 'trainerResults')).toBe(true);
    expect(canAccess('training_staff', 'trainerResults')).toBe(true);
    expect(canAccess('trainee', 'trainerResults')).toBe(false);
  });

  it('lands each role on a screen it can open', () => {
    expect(homeFor('incident_commander')).toBe('/live');
    expect(homeFor('field_responder')).toBe('/capture');
    expect(homeFor('trainee')).toBe('/trainer');
    ROLES.forEach((r) => expect(navFor(r).map((i) => i.path)).toContain(homeFor(r)));
  });
});

export type NavItem = { label: string; to?: string };
export type NavGroup = { group: string; items: NavItem[] };

/** Client workspace menu. Items without `to` are planned modules (shown as "soon"). */
export const clientNav: NavGroup[] = [
  { group: 'Home', items: [{ label: 'Dashboard', to: '/' }] },
  { group: 'Talent', items: [{ label: 'Recruitment', to: '/recruitment' }, { label: 'Onboarding', to: '/onboarding' }] },
  { group: 'Employees', items: [{ label: 'People' }, { label: 'Contracts', to: '/contracts' }, { label: 'Leavers', to: '/leavers' }] },
  { group: 'Time and pay', items: [{ label: 'Leave and holiday', to: '/leave' }, { label: 'Time and payroll', to: '/payroll' }] },
  { group: 'Compliance', items: [{ label: 'Compliance centre', to: '/compliance' }, { label: 'Documents' }] },
  { group: 'Growth', items: [{ label: 'Performance', to: '/performance' }, { label: 'Training' }] },
  { group: 'Insights', items: [{ label: 'Reports' }] },
  { group: 'Self-service', items: [{ label: 'Employee app', to: '/app' }] },
];

/** Sharper Labs platform (super-admin) menu. */
export const platformNav: NavGroup[] = [
  {
    group: 'Platform',
    items: [{ label: 'Client companies', to: '/platform' }, { label: 'Plans and billing' }, { label: 'Modules' }, { label: 'Usage' }, { label: 'Security and audit' }],
  },
];

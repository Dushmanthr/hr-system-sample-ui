/**
 * Illustrative mock data for the sample UI. Replace each export with an API call
 * (e.g. via fetch or TanStack Query) when the backend exists.
 */
import type { KpiItem, Step } from '@/components/ui';
import type {
  ActionItem, CalendarRow, ChecklistStep, ComplianceItem, Contract, Goal, Job, LeaveRequest, PipelineStage, ReviewCycle, Starter, Tenant, Timesheet,
} from './types';

/* ---------------- Dashboard ---------------- */
export const dashboardKpis: KpiItem[] = [
  { label: 'Headcount', value: '412' },
  { label: 'Starters', value: '18', note: 'last 30 days' },
  { label: 'Leavers', value: '6', note: 'last 30 days' },
  { label: 'Open roles', value: '9', note: '54 applicants' },
  { label: 'Absence rate', value: '3.1%', note: 'last 30 days' },
  { label: 'Overdue actions', value: '11', note: '4 escalated', tone: 'red' },
];

export const outstandingActions: ActionItem[] = [
  { id: 'a1', action: 'Visa expires: new evidence', person: 'Employee 104', place: 'Northgate Foods · Leeds', owner: 'Site manager', due: '12 Dec', status: { label: 'Overdue', tone: 'red' }, link: '/compliance', linkLabel: 'Open' },
  { id: 'a2', action: 'Contract awaiting signature', person: 'Employee 233', place: 'Northgate Retail · York', owner: 'HR Manager', due: '14 Dec', status: { label: 'Due soon', tone: 'amb' }, link: '/contracts', linkLabel: 'Remind' },
  { id: 'a3', action: 'Offer to approve', person: 'Candidate 17', place: 'Northgate Retail · Hull', owner: 'Owner', due: '15 Dec', status: { label: 'Open', tone: 'blu' }, link: '/recruitment', linkLabel: 'Review' },
  { id: 'a4', action: 'Probation review', person: 'Employee 318', place: 'Northgate Logistics · Depot', owner: 'Line manager', due: '16 Dec', status: { label: 'Open', tone: 'blu' }, link: '/performance', linkLabel: 'Open' },
  { id: 'a5', action: 'Timesheets to approve (14)', person: 'York team', place: 'Northgate Retail · York', owner: 'Site manager', due: '17 Dec', status: { label: 'Due soon', tone: 'amb' }, link: '/payroll', linkLabel: 'Approve' },
  { id: 'a6', action: 'Leaver checklist', person: 'Employee 052', place: 'Northgate Foods · Leeds', owner: 'HR Manager', due: '19 Dec', status: { label: 'Open', tone: 'blu' }, link: '/leavers', linkLabel: 'Open' },
];

export const headcountBySite = [
  { site: 'Leeds', value: 96 }, { site: 'York', value: 88 }, { site: 'Hull', value: 71 },
  { site: 'Depot', value: 64 }, { site: 'Sheffield', value: 52 }, { site: 'Office', value: 41 },
];

/* ---------------- Recruitment ---------------- */
export const pipeline: PipelineStage[] = [
  { stage: 'Applied', count: 24, candidates: [{ id: 'c31', name: 'Candidate 31', note: 'Applied 2 days ago' }, { id: 'c32', name: 'Candidate 32', note: 'Applied today' }, { id: 'c29', name: 'Candidate 29', note: 'Applied 3 days ago' }] },
  { stage: 'Shortlisted', count: 9, candidates: [{ id: 'c21', name: 'Candidate 21', note: 'CV score 4/5' }, { id: 'c24', name: 'Candidate 24', note: 'CV score 4/5' }] },
  { stage: 'Interview', count: 5, candidates: [{ id: 'c17', name: 'Candidate 17', note: 'Interview 15 Dec, 10:00', tag: { label: 'Booked', tone: 'blu' } }, { id: 'c19', name: 'Candidate 19', note: 'Interview 16 Dec, 14:00', tag: { label: 'Booked', tone: 'blu' } }] },
  { stage: 'Offer', count: 2, candidates: [{ id: 'c12', name: 'Candidate 12', note: 'Offer awaiting approval', tag: { label: 'Approval', tone: 'amb' } }, { id: 'c14', name: 'Candidate 14', note: 'Offer sent', tag: { label: 'On track', tone: 'grn' } }] },
  { stage: 'Hired', count: 3, candidates: [{ id: 'c08', name: 'Candidate 08', note: 'Starts 6 Jan · onboarding', tag: { label: 'On track', tone: 'grn' } }] },
];

export const openJobs: Job[] = [
  { id: 'j1', title: 'Sales Assistant', place: 'Northgate Retail · Hull', applicants: 43, stage: 'Interviewing', manager: 'Store manager', status: { label: 'Live', tone: 'grn' } },
  { id: 'j2', title: 'Warehouse Operative', place: 'Northgate Logistics · Depot', applicants: 11, stage: 'Shortlisting', manager: 'Depot manager', status: { label: 'Live', tone: 'grn' } },
  { id: 'j3', title: 'Payroll Officer', place: 'Group office', applicants: 0, stage: 'Awaiting approval', manager: 'Finance lead', status: { label: 'Draft', tone: 'amb' } },
];

/* ---------------- Onboarding ---------------- */
export const starters: Starter[] = [
  { id: 's1', name: 'Candidate 08', detail: 'Sales Assistant · Hull · starts 6 Jan', progress: 38 },
  { id: 's2', name: 'Employee 401', detail: 'Picker · Depot · starts 19 Dec', progress: 85 },
  { id: 's3', name: 'Employee 402', detail: 'Chef · Leeds · starts 2 Jan', progress: 30 },
  { id: 's4', name: 'Employee 403', detail: 'Driver · Depot · starts 5 Jan', progress: 15 },
  { id: 's5', name: 'Employee 404', detail: 'Sales Assistant · York · starts 9 Jan', progress: 0 },
];

export const onboardingChecklist: ChecklistStep[] = [
  { id: 'o1', step: 'Personal and bank details', owner: 'Starter', due: '20 Dec', status: { label: 'Done', tone: 'grn' } },
  { id: 'o2', step: 'Identity document uploaded', owner: 'Starter', due: '20 Dec', status: { label: 'Done', tone: 'grn' } },
  { id: 'o3', step: 'Right-to-work check recorded', owner: 'HR Manager', due: '23 Dec', status: { label: 'Done', tone: 'grn' } },
  { id: 'o4', step: 'Contract signed', owner: 'Starter', due: '27 Dec', status: { label: 'Awaiting signature', tone: 'amb' } },
  { id: 'o5', step: 'Handbook read and accepted', owner: 'Starter', due: '3 Jan', status: { label: 'Sent', tone: 'blu' } },
  { id: 'o6', step: 'Uniform and till login', owner: 'Store manager', due: '5 Jan', status: { label: 'Not started', tone: 'gry' } },
  { id: 'o7', step: 'Induction and age-restricted sales training', owner: 'Store manager', due: '6 Jan', status: { label: 'Not started', tone: 'gry' } },
  { id: 'o8', step: 'Payroll set-up', owner: 'Payroll', due: '6 Jan', status: { label: 'Not started', tone: 'gry' } },
];

/* ---------------- Contracts ---------------- */
export const contractKpis: KpiItem[] = [
  { label: 'Draft', value: '4' }, { label: 'Awaiting approval', value: '2' },
  { label: 'Sent for signature', value: '6', note: '1 over 5 days', tone: 'amb' },
  { label: 'Signed (30 days)', value: '27' }, { label: 'Variations pending', value: '3' },
];

export const contractTimeline: { step: string; detail: string; status: { label: string; tone: 'grn' | 'amb' | 'gry' } }[] = [
  { step: 'Drafted from template', detail: 'HR Manager · 18 Dec', status: { label: 'Done', tone: 'grn' } },
  { step: 'Pay and hours approved', detail: 'Owner · 19 Dec', status: { label: 'Done', tone: 'grn' } },
  { step: 'Sent for e-signature', detail: '20 Dec', status: { label: 'Done', tone: 'grn' } },
  { step: 'Viewed by employee', detail: '21 Dec', status: { label: 'Done', tone: 'grn' } },
  { step: 'Signed', detail: 'Reminder sent 23 Dec', status: { label: 'Waiting', tone: 'amb' } },
  { step: 'Filed to employee record', detail: 'Automatic on signing', status: { label: 'Next', tone: 'gry' } },
];

export const recentContracts: Contract[] = [
  { id: 'k1', name: 'Main terms', person: 'Candidate 08', type: 'New starter', status: { label: 'Sent', tone: 'amb' } },
  { id: 'k2', name: 'Variation: hours', person: 'Employee 233', type: 'Change', status: { label: 'Sent', tone: 'amb' } },
  { id: 'k3', name: 'Main terms', person: 'Employee 401', type: 'New starter', status: { label: 'Signed', tone: 'grn' } },
  { id: 'k4', name: 'Variation: promotion', person: 'Employee 118', type: 'Change', status: { label: 'Approval', tone: 'blu' } },
];

/* ---------------- Compliance ---------------- */
export const complianceKpis: KpiItem[] = [
  { label: 'Visas expiring (90 days)', value: '7', tone: 'amb' }, { label: 'RTW checks due', value: '3', tone: 'amb' },
  { label: 'Expired items', value: '2', tone: 'red' }, { label: 'Missing documents', value: '9', tone: 'amb' }, { label: 'Sponsored workers', value: '41' },
];

export const complianceItems: ComplianceItem[] = [
  { id: 'q1', item: 'Visa expiry: new evidence', person: 'Employee 104', place: 'Foods · Leeds', due: '12 Dec', owner: 'Site manager', reminders: '90 ✓ 60 ✓ 30 ✓', escalation: { label: 'Escalated to HR', tone: 'red' }, primaryAction: true },
  { id: 'q2', item: 'Right-to-work follow-up', person: 'Employee 219', place: 'Retail · York', due: '8 Jan', owner: 'HR Manager', reminders: '90 ✓ 60 ✓', escalation: { label: 'Not escalated', tone: 'gry' } },
  { id: 'q3', item: 'DBS renewal', person: 'Employee 087', place: 'Foods · Leeds', due: '20 Jan', owner: 'HR Manager', reminders: '60 ✓', escalation: { label: 'Not escalated', tone: 'gry' } },
  { id: 'q4', item: 'Driving licence check', person: 'Employee 305', place: 'Logistics · Depot', due: '22 Jan', owner: 'Depot manager', reminders: '30 due', escalation: { label: 'Not escalated', tone: 'gry' } },
  { id: 'q5', item: 'Food hygiene certificate', person: 'Employee 142', place: 'Foods · Leeds', due: 'Expired', owner: 'Site manager', reminders: 'Chased 2×', escalation: { label: 'Escalated to HR', tone: 'red' } },
];

export const reminderTimeline: Step[] = [
  { label: '90 days before', tone: 'grn', note: 'Reminder to site manager' },
  { label: '60 days before', tone: 'grn', note: 'Reminder sent' },
  { label: '30 days before', tone: 'grn', note: 'Reminder sent' },
  { label: '3 days overdue', tone: 'red', note: 'Escalated to HR Manager' },
  { label: 'Check recorded', tone: 'gry', note: 'Waiting for evidence' },
];

export const checksByCompany = [
  { company: 'Northgate Foods', checks: 'RTW, food hygiene, DBS for some roles' },
  { company: 'Northgate Retail', checks: 'RTW, age-restricted sales' },
  { company: 'Northgate Logistics', checks: 'RTW, driving licence, forklift' },
];

/* ---------------- Leave ---------------- */
export const leaveKpis: KpiItem[] = [
  { label: 'Requests waiting', value: '2', tone: 'amb' }, { label: 'Off today', value: '1' }, { label: 'Off sick', value: '1' }, { label: 'Bank holidays this month', value: '2' },
];

export const leaveRequests: LeaveRequest[] = [
  { id: 'l1', employee: 'Employee 211', dates: '22–24 Dec', days: 3, type: 'Annual leave', balanceAfter: '4.5 days' },
  { id: 'l2', employee: 'Employee 145', dates: '19 Dec', days: 1, type: 'Annual leave', balanceAfter: '12 days' },
];

export const calendarDays = ['M 15', 'T 16', 'W 17', 'T 18', 'F 19', 'S 20', 'S 21', 'M 22', 'T 23', 'W 24', 'T 25', 'F 26'];

export const teamCalendar: CalendarRow[] = [
  { employee: 'Employee 211', marks: { 7: 'requested', 8: 'requested', 9: 'requested', 10: 'bank', 11: 'bank' } },
  { employee: 'Employee 145', marks: { 4: 'holiday', 10: 'bank', 11: 'bank' } },
  { employee: 'Employee 233', marks: { 10: 'bank', 11: 'bank' } },
  { employee: 'Employee 260', marks: { 0: 'sick', 1: 'sick', 10: 'bank', 11: 'bank' } },
  { employee: 'Employee 271', marks: { 10: 'bank', 11: 'bank' } },
];

export const entitlementExamples = [
  { title: 'Full-time', detail: '5 days a week', rule: '5.6 weeks', result: '28 days' },
  { title: 'Part-time', detail: '3 days a week', rule: '5.6 weeks × 3 days', result: '16.8 days' },
  { title: 'Joiner', detail: 'starts mid-year', rule: 'Pro-rata to the holiday year end', result: 'Automatic' },
  { title: 'Irregular hours', detail: '180 hours worked', rule: '12.07% of hours worked', result: '21.7 hours' },
];

/* ---------------- Performance ---------------- */
export const performanceKpis: KpiItem[] = [
  { label: 'Reviews complete', value: '62%' }, { label: 'Goals on track', value: '74%' }, { label: '1:1s this month', value: '86' }, { label: 'Improvement plans', value: '4' },
];

export const goals: Goal[] = [
  { id: 'g1', goal: 'Hit store sales target', measure: 'Sales vs plan', progress: 92 },
  { id: 'g2', goal: 'Reduce stock loss', measure: 'Shrinkage below target', progress: 70 },
  { id: 'g3', goal: 'Complete team training', measure: 'Mandatory courses done', progress: 100 },
  { id: 'g4', goal: 'Improve customer score', measure: 'Survey score', progress: 55 },
];

export const reviewCycles: ReviewCycle[] = [
  { company: 'Northgate Retail', self: 88, manager: 64, signOff: 41 },
  { company: 'Northgate Foods', self: 75, manager: 52, signOff: 30 },
  { company: 'Northgate Logistics', self: 93, manager: 71, signOff: 58 },
];

export const oneToOnes = [
  { id: 'p1', text: 'Employee 233 · 1:1 due 18 Dec', status: { label: 'Scheduled', tone: 'blu' as const } },
  { id: 'p2', text: 'Employee 260 · improvement plan review', status: { label: 'Due 20 Dec', tone: 'amb' as const } },
  { id: 'p3', text: 'Employee 318 · probation review', status: { label: 'Due 16 Dec', tone: 'blu' as const } },
];

/* ---------------- Payroll ---------------- */
export const payRunSteps: Step[] = [
  { label: 'Timesheets', tone: 'grn', note: 'Done' }, { label: 'Approve hours', tone: 'amb', note: '3 left' },
  { label: 'Calculate pay', tone: 'gry', note: 'Next' }, { label: 'Review', tone: 'gry' }, { label: 'Submit to HMRC (RTI)', tone: 'gry' }, { label: 'Payslips', tone: 'gry' },
];

export const timesheets: Timesheet[] = [
  { id: 't1', employee: 'Employee 211', site: 'York', contracted: '96h', worked: '102h', overtime: '6h', holiday: '0', sick: '0', approved: false },
  { id: 't2', employee: 'Employee 233', site: 'York', contracted: '96h', worked: '96h', overtime: '0', holiday: '8h', sick: '0', approved: false },
  { id: 't3', employee: 'Employee 260', site: 'York', contracted: '64h', worked: '48h', overtime: '0', holiday: '0', sick: '16h', approved: false },
  { id: 't4', employee: 'Employee 145', site: 'Leeds', contracted: '160h', worked: '164h', overtime: '4h', holiday: '8h', sick: '0', approved: true },
  { id: 't5', employee: 'Employee 401', site: 'Depot', contracted: 'Zero hours', worked: '71h', overtime: '0', holiday: '8.6h', sick: '0', approved: true },
];

/* ---------------- Leavers ---------------- */
export const leaverChecklist: ChecklistStep[] = [
  { id: 'x1', step: 'Resignation letter filed', owner: 'HR Manager', due: '3 Dec', status: { label: 'Done', tone: 'grn' } },
  { id: 'x2', step: 'Final holiday calculated', owner: 'System', due: 'Automatic', status: { label: 'Done', tone: 'grn' } },
  { id: 'x3', step: 'Handover plan', owner: 'Line manager', due: '20 Dec', status: { label: 'In progress', tone: 'blu' } },
  { id: 'x4', step: 'Return uniform, keys and laptop', owner: 'Line manager', due: '31 Dec', status: { label: 'Not started', tone: 'gry' } },
  { id: 'x5', step: 'Remove system access', owner: 'IT', due: '31 Dec', status: { label: 'Scheduled', tone: 'gry' } },
  { id: 'x6', step: 'Exit interview', owner: 'HR Manager', due: '29 Dec', status: { label: 'Booked', tone: 'blu' } },
  { id: 'x7', step: 'Final pay and P45', owner: 'Payroll', due: 'Next pay run', status: { label: 'Waiting', tone: 'gry' } },
];

export const leavingTypes = ['Resignation', 'Dismissal', 'Redundancy', 'End of fixed term', 'Retirement'];

/* ---------------- Platform console ---------------- */
export const platformKpis: KpiItem[] = [
  { label: 'Client companies', value: '5' }, { label: 'Employees managed', value: '1,994' }, { label: 'Sites', value: '58' }, { label: 'Trials', value: '1' }, { label: 'Uptime (30 days)', value: '[99.x%]' },
];

export const tenants: Tenant[] = [
  { id: 'n1', name: 'Northgate Retail Group', plan: '[Plan]', employees: '412', sites: 9, modules: 'All', region: 'UK', status: { label: 'Active', tone: 'grn' } },
  { id: 'n2', name: 'Client B (care group)', plan: '[Plan]', employees: '186', sites: 5, modules: 'Core, Leave, Compliance, Training', region: 'UK', status: { label: 'Active', tone: 'grn' } },
  { id: 'n3', name: 'Client C (HR consultancy)', plan: '[Plan]', employees: '1,240', sites: 38, modules: 'Core, Leave, Compliance', region: 'UK', status: { label: 'Active', tone: 'grn' } },
  { id: 'n4', name: 'Client D (restaurants)', plan: '[Plan]', employees: '64', sites: 4, modules: 'Core, Leave, Rota', region: 'UK', status: { label: 'Trial', tone: 'amb' } },
  { id: 'n5', name: 'Client E', plan: '[Plan]', employees: '92', sites: 2, modules: 'Core', region: 'UK', status: { label: 'Suspended', tone: 'gry' } },
];

export const tenantModules = [
  { module: 'Core HR and compliance', on: true }, { module: 'Leave and holiday', on: true }, { module: 'Rota and time', on: true },
  { module: 'Payroll', on: false }, { module: 'Performance', on: false },
];

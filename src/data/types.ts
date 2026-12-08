import type { Tone } from '@/components/ui';

export type Status = { label: string; tone: Tone };

export type ActionItem = { id: string; action: string; person: string; place: string; owner: string; due: string; status: Status; link: string; linkLabel: string };

export type Candidate = { id: string; name: string; note: string; tag?: Status };
export type PipelineStage = { stage: string; count: number; candidates: Candidate[] };
export type Job = { id: string; title: string; place: string; applicants: number; stage: string; manager: string; status: Status };

export type Starter = { id: string; name: string; detail: string; progress: number };
export type ChecklistStep = { id: string; step: string; owner: string; due: string; status: Status };

export type Contract = { id: string; name: string; person: string; type: string; status: Status };

export type ComplianceItem = { id: string; item: string; person: string; place: string; due: string; owner: string; reminders: string; escalation: Status; primaryAction?: boolean };

export type LeaveRequest = { id: string; employee: string; dates: string; days: number; type: string; balanceAfter: string; decision?: 'Approved' | 'Rejected' };
export type CalendarRow = { employee: string; marks: Record<number, 'holiday' | 'requested' | 'sick' | 'bank'> };

export type Goal = { id: string; goal: string; measure: string; progress: number };
export type ReviewCycle = { company: string; self: number; manager: number; signOff: number };

export type Timesheet = { id: string; employee: string; site: string; contracted: string; worked: string; overtime: string; holiday: string; sick: string; approved: boolean };

export type Tenant = { id: string; name: string; plan: string; employees: string; sites: number; modules: string; region: string; status: Status };

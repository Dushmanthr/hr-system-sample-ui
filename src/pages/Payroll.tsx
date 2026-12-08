import { useState } from 'react';
import { Badge, Button, Card, InfoList, PageHeader, Select, StepTracker } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { payRunSteps, timesheets } from '@/data/mock';
import type { Timesheet } from '@/data/types';

export default function Payroll() {
  const [rows, setRows] = useState<Timesheet[]>(timesheets);
  const left = rows.filter((r) => !r.approved).length;
  const approve = (id: string) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, approved: true } : r)));
  const approveAll = () => setRows((rs) => rs.map((r) => ({ ...r, approved: true })));

  const steps = payRunSteps.map((s) =>
    s.label === 'Approve hours' ? { ...s, tone: left ? ('amb' as const) : ('grn' as const), note: left ? `${left} left` : 'Done' } : s,
  );

  return (
    <>
      <PageHeader
        title="Time and payroll"
        subtitle="Pay period 1–31 December · monthly"
        actions={
          <>
            <Button>Rotas</Button>
            <Button variant="primary" onClick={approveAll} disabled={!left}>Approve all hours</Button>
          </>
        }
      />

      <Card title="December pay run · Northgate Retail">
        <StepTracker steps={steps} />
      </Card>

      <Card
        title="Timesheets"
        actions={
          <>
            <Select label="Site" options={['All sites', 'York', 'Leeds', 'Depot']} />
            <Select label="Status" options={['All', 'To approve', 'Approved']} />
          </>
        }
      >
        <DataTable
          caption="Timesheets"
          rows={rows}
          rowKey={(r) => r.id}
          columns={[
            { header: 'Employee', primary: true, render: (r) => r.employee },
            { header: 'Site', render: (r) => r.site },
            { header: 'Contracted', render: (r) => r.contracted },
            { header: 'Worked', render: (r) => r.worked },
            { header: 'Overtime', render: (r) => r.overtime },
            { header: 'Holiday', hideOnMobile: true, render: (r) => r.holiday },
            { header: 'Sick', hideOnMobile: true, render: (r) => r.sick },
            { header: 'Status', render: (r) => (r.approved ? <Badge tone="grn">Approved</Badge> : <Badge tone="amb">To approve</Badge>) },
            { header: '', render: (r) => (r.approved ? null : <Button size="sm" variant="primary" onClick={() => approve(r.id)}>Approve</Button>) },
          ]}
        />
      </Card>

      <div className="grid-2">
        <Card title="Pay run summary">
          <InfoList items={[
            { label: 'Employees paid', value: '238' },
            { label: 'Gross pay', value: '[£ total]' },
            { label: 'Employer National Insurance', value: '[£ total]' },
            { label: 'Pension contributions', value: '[£ total]' },
            { label: 'Statutory payments (SSP, SMP)', value: '[£ total]' },
          ]} />
        </Card>
        <Card title="Checks before paying">
          <InfoList items={[
            { label: 'Pay below minimum wage', value: <Badge tone="grn">None found</Badge> },
            { label: 'Starters and leavers this period', value: '9 · 4' },
            { label: 'Pension auto-enrolment', value: <Badge tone="blu">3 newly eligible</Badge> },
            { label: 'Or export to payroll software', value: <Button size="sm">Export</Button> },
          ]} />
        </Card>
      </div>
    </>
  );
}

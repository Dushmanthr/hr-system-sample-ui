import { Badge, Button, Card, KpiGrid, PageHeader, Select, StepTracker } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { checksByCompany, complianceItems, complianceKpis, reminderTimeline } from '@/data/mock';

export default function Compliance() {
  return (
    <>
      <PageHeader
        title="Compliance centre"
        subtitle="Every check, expiry and follow-up across all companies"
        actions={
          <>
            <Button>Reminder rules</Button>
            <Button variant="primary">Audit report</Button>
          </>
        }
      />
      <KpiGrid items={complianceKpis} />

      <Card
        title="Compliance actions"
        actions={
          <>
            <Select label="Type" options={['All checks', 'Visas', 'Right to work', 'DBS', 'Licences', 'Certificates']} />
            <Select label="Company" options={['All', 'Northgate Retail', 'Northgate Foods', 'Northgate Logistics']} />
          </>
        }
      >
        <DataTable
          caption="Compliance actions"
          rows={complianceItems}
          rowKey={(r) => r.id}
          columns={[
            { header: 'Item', primary: true, render: (r) => r.item },
            { header: 'Person', render: (r) => r.person },
            { header: 'Company · site', render: (r) => r.place },
            { header: 'Due', render: (r) => r.due },
            { header: 'Owner', hideOnMobile: true, render: (r) => r.owner },
            { header: 'Reminders', render: (r) => r.reminders },
            { header: 'Escalation', render: (r) => <Badge tone={r.escalation.tone}>{r.escalation.label}</Badge> },
            { header: '', render: (r) => (r.primaryAction ? <Button size="sm" variant="primary">Record check</Button> : <Button size="sm">Open</Button>) },
          ]}
        />
      </Card>

      <div className="grid-main-side">
        <Card title="Reminder timeline · Employee 104">
          <StepTracker steps={reminderTimeline} />
        </Card>
        <Card title="Checks by company">
          {checksByCompany.map((c) => (
            <div className="list-row" key={c.company} style={{ flexWrap: 'wrap' }}>
              <span className="grow">{c.company}</span>
              <Badge tone="blu">{c.checks}</Badge>
            </div>
          ))}
        </Card>
      </div>

      <p className="muted small">Automatic reminders support compliance; HR still records every check with evidence.</p>
    </>
  );
}

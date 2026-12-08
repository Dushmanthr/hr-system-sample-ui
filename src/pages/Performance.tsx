import { Badge, Button, Card, Field, KpiGrid, PageHeader, ProgressBar } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { goals, oneToOnes, performanceKpis, reviewCycles } from '@/data/mock';

export default function Performance() {
  return (
    <>
      <PageHeader
        title="Performance"
        subtitle="2026 annual review cycle · 62% complete"
        actions={
          <>
            <Button>Review templates</Button>
            <Button variant="primary">Set goals</Button>
          </>
        }
      />
      <KpiGrid items={performanceKpis} />

      <div className="grid-main-side">
        <Card title="Goals and KPIs · Store Manager, York">
          {goals.map((g) => (
            <div className="list-row" key={g.id} style={{ display: 'block' }}>
              <div className="row">
                <b>{g.goal}</b>
                <span className="spacer" />
                <span className="muted">{g.measure}</span>
                <b style={{ width: 48, textAlign: 'right' }}>{g.progress}%</b>
              </div>
              <div style={{ marginTop: 8 }}><ProgressBar value={g.progress} label={`${g.goal} progress`} /></div>
            </div>
          ))}
        </Card>
        <Card title="One-to-ones and plans">
          {oneToOnes.map((o) => (
            <div className="list-row" key={o.id}>
              <span className="grow">{o.text}</span>
              <Badge tone={o.status.tone}>{o.status.label}</Badge>
            </div>
          ))}
        </Card>
      </div>

      <Card title="Review cycle by company">
        <DataTable
          caption="Review cycle by company"
          rows={reviewCycles}
          rowKey={(r) => r.company}
          columns={[
            { header: 'Company', primary: true, render: (r) => r.company },
            { header: 'Self-assessment', render: (r) => `${r.self}%` },
            { header: 'Manager review', render: (r) => `${r.manager}%` },
            { header: 'Sign-off', render: (r) => `${r.signOff}%` },
            { header: 'Progress', hideOnMobile: true, render: (r) => <div style={{ width: 140 }}><ProgressBar value={r.manager} /></div> },
          ]}
        />
      </Card>

      <Card title="Annual review · Employee 318">
        <div className="fields">
          <Field label="Overall rating" value="Meets expectations" />
          <Field label="Strengths" value="Customer service, reliability" />
          <Field label="Next step" value="Supervisor training" />
        </div>
        <div className="row" style={{ marginTop: 14 }}>
          <Button variant="primary">Sign off review</Button>
          <Button>Add development plan</Button>
        </div>
      </Card>
    </>
  );
}

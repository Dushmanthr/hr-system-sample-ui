import { Badge, Button, Card, InfoList, KpiGrid, PageHeader } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { dashboardKpis, headcountBySite, outstandingActions } from '@/data/mock';

export default function Dashboard() {
  const max = Math.max(...headcountBySite.map((s) => s.value));
  return (
    <>
      <PageHeader
        title="Good morning, HR Manager"
        subtitle="Northgate Retail Group · all companies and sites"
        actions={
          <>
            <Button to="/recruitment">Post a job</Button>
            <Button to="/onboarding">Add starter</Button>
            <Button to="/contracts" variant="primary">Issue contract</Button>
          </>
        }
      />
      <KpiGrid items={dashboardKpis} />

      <div className="grid-main-side">
        <Card title="Outstanding actions" actions={<span className="muted small">Owners and due dates set automatically</span>}>
          <DataTable
            caption="Outstanding actions"
            rows={outstandingActions}
            rowKey={(r) => r.id}
            columns={[
              { header: 'Action', primary: true, render: (r) => r.action },
              { header: 'Person', render: (r) => r.person },
              { header: 'Company · site', hideOnMobile: true, render: (r) => r.place },
              { header: 'Owner', render: (r) => r.owner },
              { header: 'Due', render: (r) => r.due },
              { header: 'Status', render: (r) => <Badge tone={r.status.tone}>{r.status.label}</Badge> },
              { header: '', render: (r) => <Button to={r.link} size="sm">{r.linkLabel}</Button> },
            ]}
          />
        </Card>

        <div className="stack">
          <Card title="Headcount by site">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {headcountBySite.map((s) => (
                <div key={s.site} className="row small" style={{ flexWrap: 'nowrap' }}>
                  <span style={{ width: 80 }}>{s.site}</span>
                  <div className="bar" style={{ flex: 1, height: 12, borderRadius: 4 }}>
                    <i style={{ width: `${(s.value / max) * 100}%` }} />
                  </div>
                  <b style={{ width: 28, textAlign: 'right' }}>{s.value}</b>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Compliance health">
            <InfoList items={[
              { label: 'Right-to-work checks valid', value: '98%' },
              { label: 'Visas expiring (90 days)', value: '7' },
              { label: 'Mandatory training complete', value: '91%' },
            ]} />
          </Card>
        </div>
      </div>

      <div className="grid-2">
        <Card title="Leave requests">
          {[{ who: 'Employee 211 · 3 days', where: 'York · 22–24 Dec' }, { who: 'Employee 145 · 1 day', where: 'Leeds · 19 Dec' }].map((r) => (
            <div className="list-row" key={r.who}>
              <div className="grow">
                {r.who}
                <div className="muted">{r.where}</div>
              </div>
              <Button to="/leave" size="sm">Review</Button>
            </div>
          ))}
        </Card>
        <Card title="This month">
          <InfoList items={[
            { label: 'Pay run', value: <Badge tone="amb">Timesheets open</Badge> },
            { label: 'Appraisal cycle', value: <Badge tone="blu">62% complete</Badge> },
            { label: 'New starters next week', value: '5' },
          ]} />
        </Card>
      </div>
    </>
  );
}

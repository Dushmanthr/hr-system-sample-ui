import type { ReactNode } from 'react';
import { Badge, Button, Card, KpiGrid, PageHeader } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { contractKpis, contractTimeline, recentContracts } from '@/data/mock';

/** Highlights a value filled in automatically from the employee record. */
const Auto = ({ children }: { children: ReactNode }) => (
  <span style={{ background: 'var(--primary-tint)', borderRadius: 4, padding: '0 4px' }}>{children}</span>
);

export default function Contracts() {
  return (
    <>
      <PageHeader
        title="Contracts"
        subtitle="Create, approve, e-sign and file contracts and variations"
        actions={
          <>
            <Button>Templates</Button>
            <Button variant="primary">New contract</Button>
          </>
        }
      />
      <KpiGrid items={contractKpis} />

      <div className="grid-main-side">
        <Card title="Statement of main terms of employment" actions={<Badge>Template: Retail hourly v6</Badge>}>
          <div style={{ fontSize: 14, lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <p>This contract is between <Auto>Northgate Retail Ltd</Auto> and <Auto>Candidate 08</Auto>.</p>
            <p><b>Job title:</b> <Auto>Sales Assistant</Auto> &nbsp; <b>Place of work:</b> <Auto>Hull store</Auto></p>
            <p><b>Start date:</b> <Auto>6 January</Auto> &nbsp; <b>Hours:</b> <Auto>24 per week</Auto> &nbsp; <b>Probation:</b> <Auto>3 months</Auto></p>
            <p><b>Pay:</b> <Auto>hourly rate as approved</Auto>, paid <Auto>monthly</Auto>.</p>
            <p className="muted">Holiday, notice, sickness and other terms follow the company template…</p>
            <p className="muted" style={{ fontSize: 12.5 }}>Highlighted fields are filled in automatically from the employee record.</p>
          </div>
        </Card>

        <Card title="Status">
          <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {contractTimeline.map((s) => (
              <li className="list-row" key={s.step}>
                <span style={{ minWidth: 70, textAlign: 'center' }}><Badge tone={s.status.tone}>{s.status.label}</Badge></span>
                <div className="grow">
                  {s.step}
                  <div className="muted">{s.detail}</div>
                </div>
              </li>
            ))}
          </ol>
          <div className="row" style={{ marginTop: 10 }}>
            <Button>Send reminder</Button>
            <Button>Download PDF</Button>
          </div>
        </Card>
      </div>

      <Card title="Recent contracts">
        <DataTable
          caption="Recent contracts"
          rows={recentContracts}
          rowKey={(r) => r.id}
          columns={[
            { header: 'Contract', primary: true, render: (r) => r.name },
            { header: 'Person', render: (r) => r.person },
            { header: 'Type', render: (r) => r.type },
            { header: 'Status', render: (r) => <Badge tone={r.status.tone}>{r.status.label}</Badge> },
          ]}
        />
      </Card>
    </>
  );
}

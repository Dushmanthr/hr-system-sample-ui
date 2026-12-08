import { useState } from 'react';
import { Badge, Button, Card, Field, PageHeader, Tabs } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { openJobs, pipeline } from '@/data/mock';

const TABS = ['Pipeline', 'Job details', 'Interviews', 'Talent pool'] as const;
type Tab = (typeof TABS)[number];

export default function Recruitment() {
  const [tab, setTab] = useState<Tab>('Pipeline');
  const [offerApproved, setOfferApproved] = useState(false);

  return (
    <>
      <PageHeader
        title="Recruitment"
        subtitle="Sales Assistant · Northgate Retail · Hull · 43 applicants"
        actions={
          <>
            <Button>Share job link</Button>
            <Button variant="primary">Post a job</Button>
          </>
        }
      />
      <Tabs label="Recruitment views" tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'Pipeline' ? (
        <div className="kanban" aria-label="Candidate pipeline">
          {pipeline.map((col) => (
            <section className="kanban-col" key={col.stage} aria-label={`${col.stage}, ${col.count} candidates`}>
              <div className="row">
                <b>{col.stage}</b>
                <span className="spacer" />
                <Badge>{col.count}</Badge>
              </div>
              {col.candidates.map((c) => (
                <article className="kanban-card" key={c.id}>
                  <div className="row">
                    <b style={{ fontSize: 14 }}>{c.name}</b>
                    <span className="spacer" />
                    {c.tag && <Badge tone={c.tag.tone}>{c.tag.label}</Badge>}
                  </div>
                  <div className="muted" style={{ fontSize: 12.5, marginTop: 4 }}>{c.note}</div>
                </article>
              ))}
            </section>
          ))}
        </div>
      ) : (
        <Card>
          <p className="muted">The "{tab}" view is planned for a later version of this sample.</p>
        </Card>
      )}

      <div className="grid-2">
        <Card title="Offer · Candidate 12" actions={offerApproved ? <Badge tone="grn">Approved</Badge> : <Badge tone="amb">Awaiting approval</Badge>}>
          <div className="fields">
            <Field label="Role" value="Sales Assistant, 24 hours" />
            <Field label="Start date" value="6 January" />
            <Field label="Pay" value="Hourly rate as approved" />
            <Field label="Approver" value="Owner" />
          </div>
          <div className="row" style={{ marginTop: 14 }}>
            <Button variant="primary" onClick={() => setOfferApproved(true)} disabled={offerApproved}>
              {offerApproved ? 'Offer approved' : 'Approve offer'}
            </Button>
            <span className="muted small">Hired candidates move to onboarding in one click</span>
          </div>
        </Card>
        <Card title="Open jobs">
          <DataTable
            caption="Open jobs"
            rows={openJobs}
            rowKey={(r) => r.id}
            columns={[
              { header: 'Job', primary: true, render: (r) => r.title },
              { header: 'Company · site', render: (r) => r.place },
              { header: 'Applicants', render: (r) => r.applicants },
              { header: 'Stage', hideOnMobile: true, render: (r) => r.stage },
              { header: 'Status', render: (r) => <Badge tone={r.status.tone}>{r.status.label}</Badge> },
            ]}
          />
        </Card>
      </div>
    </>
  );
}

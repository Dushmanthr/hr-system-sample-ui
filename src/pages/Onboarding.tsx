import { useState } from 'react';
import { Badge, Button, Card, PageHeader, ProgressBar } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { onboardingChecklist, starters } from '@/data/mock';

export default function Onboarding() {
  const [selected, setSelected] = useState(starters[0].id);
  const current = starters.find((s) => s.id === selected) ?? starters[0];
  const done = onboardingChecklist.filter((s) => s.status.label === 'Done').length;

  return (
    <>
      <PageHeader title="Onboarding" subtitle="Checklists set per company and job role" actions={<Button variant="primary">Add starter</Button>} />

      <div className="grid-side-main">
        <Card title={`New starters (${starters.length})`}>
          <div role="listbox" aria-label="New starters">
            {starters.map((s) => (
              <button
                key={s.id}
                type="button"
                role="option"
                aria-selected={s.id === selected}
                onClick={() => setSelected(s.id)}
                className="list-row"
                style={{
                  width: '100%', textAlign: 'left', border: 0, cursor: 'pointer', borderRadius: 10, padding: 10,
                  background: s.id === selected ? '#EEF7F5' : 'transparent', color: 'inherit',
                }}
              >
                <div className="grow">
                  <b>{s.name}</b>
                  <div className="muted">{s.detail}</div>
                  <div style={{ marginTop: 8 }}><ProgressBar value={s.progress} label={`${s.name} onboarding progress`} /></div>
                </div>
                <Badge tone="blu">{s.progress}%</Badge>
              </button>
            ))}
          </div>
        </Card>

        <div className="stack">
          <Card title={`${current.name} · ${current.detail.split(' · ')[0]}`} actions={<Badge tone="blu">Checklist: retail</Badge>}>
            <div className="muted small">{current.detail}</div>
            <div className="row" style={{ marginTop: 12, flexWrap: 'nowrap' }}>
              <div style={{ flex: 1 }}><ProgressBar value={(done / onboardingChecklist.length) * 100} /></div>
              <span className="muted small">{done} of {onboardingChecklist.length} steps</span>
            </div>
          </Card>
          <Card title="Checklist">
            <DataTable
              caption="Onboarding checklist"
              rows={onboardingChecklist}
              rowKey={(r) => r.id}
              columns={[
                { header: 'Step', primary: true, render: (r) => r.step },
                { header: 'Owner', render: (r) => r.owner },
                { header: 'Due', render: (r) => r.due },
                { header: 'Status', render: (r) => <Badge tone={r.status.tone}>{r.status.label}</Badge> },
              ]}
            />
          </Card>
          <div className="grid-2">
            <Card title="Starter portal">
              <p className="muted" style={{ fontSize: 14 }}>The starter completes their details, documents and contract on their phone before day one.</p>
            </Card>
            <Card title="Reminders">
              <div className="list-row"><span className="grow">Contract unsigned 2 days · reminder sent</span><Badge tone="amb">Auto</Badge></div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

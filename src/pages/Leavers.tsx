import { Badge, Button, Card, Field, InfoList, PageHeader } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { leaverChecklist, leavingTypes } from '@/data/mock';

export default function Leavers() {
  return (
    <>
      <PageHeader title="Leavers" subtitle="Termination and offboarding" actions={<Button variant="primary">Start leaver process</Button>} />

      <div className="row small">
        <span className="muted">Leaving types supported:</span>
        {leavingTypes.map((t) => <Badge key={t}>{t}</Badge>)}
      </div>

      <Card>
        <div className="row" style={{ gap: 16 }}>
          <div className="avatar" style={{ width: 52, height: 52 }}>E52</div>
          <div>
            <h2 style={{ fontSize: 20 }}>Employee 052 · Kitchen Supervisor</h2>
            <div className="muted" style={{ fontSize: 14 }}>Northgate Foods · Leeds · joined March 2022</div>
          </div>
          <span className="spacer" />
          <Badge tone="amb">Leaving 31 Dec</Badge>
        </div>
        <div className="fields" style={{ marginTop: 16 }}>
          <Field label="Reason" value="Resignation" />
          <Field label="Notice period" value="4 weeks, worked" />
          <Field label="Last working day" value="31 December" />
          <Field label="Rehire" value="Yes" />
        </div>
      </Card>

      <div className="grid-main-side">
        <Card title="Offboarding checklist">
          <DataTable
            caption="Offboarding checklist"
            rows={leaverChecklist}
            rowKey={(r) => r.id}
            columns={[
              { header: 'Task', primary: true, render: (r) => r.step },
              { header: 'Owner', render: (r) => r.owner },
              { header: 'Due', render: (r) => r.due },
              { header: 'Status', render: (r) => <Badge tone={r.status.tone}>{r.status.label}</Badge> },
            ]}
          />
        </Card>
        <div className="stack">
          <Card title="Final pay">
            <InfoList items={[
              { label: 'Holiday entitlement to leaving date', value: '28 days' },
              { label: 'Holiday taken', value: '24 days' },
              { label: 'Holiday owed', value: '4 days' },
              { label: 'P45', value: <Badge>Issued at final pay</Badge> },
            ]} />
          </Card>
          <Card title="After leaving">
            <InfoList items={[
              { label: 'Record and documents', value: <Badge tone="blu">Archived together</Badge> },
              { label: 'Signed contracts', value: <Badge tone="blu">Kept with record</Badge> },
              { label: 'Automatic deletion', value: 'After retention period' },
            ]} />
          </Card>
        </div>
      </div>
    </>
  );
}

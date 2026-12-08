import { useState } from 'react';
import { Badge, Button, Card, KpiGrid, PageHeader } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { platformKpis, tenantModules, tenants } from '@/data/mock';

export default function PlatformConsole() {
  const [modules, setModules] = useState(tenantModules);
  const toggle = (name: string) => setModules((ms) => ms.map((m) => (m.module === name ? { ...m, on: !m.on } : m)));

  return (
    <>
      <PageHeader
        title="Platform admin console"
        subtitle="Sharper Labs view · all client companies"
        actions={
          <>
            <Button>Plans and pricing</Button>
            <Button variant="primary">Add client company</Button>
          </>
        }
      />
      <KpiGrid items={platformKpis} />

      <Card title="Client companies">
        <DataTable
          caption="Client companies (tenants)"
          rows={tenants}
          rowKey={(r) => r.id}
          columns={[
            { header: 'Client company (tenant)', primary: true, render: (r) => r.name },
            { header: 'Plan', render: (r) => r.plan },
            { header: 'Employees', render: (r) => r.employees },
            { header: 'Sites', render: (r) => r.sites },
            { header: 'Modules', render: (r) => r.modules },
            { header: 'Data region', hideOnMobile: true, render: (r) => r.region },
            { header: 'Status', render: (r) => <Badge tone={r.status.tone}>{r.status.label}</Badge> },
            { header: '', render: () => <Button size="sm">Manage</Button> },
          ]}
        />
      </Card>

      <div className="grid-main-side">
        <Card title="Separate spaces">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
            {['Northgate', 'Client B', 'Client C'].map((n) => (
              <div key={n} style={{ border: '1px dashed #9FB4B1', borderRadius: 10, padding: 12, textAlign: 'center' }}>
                <b style={{ fontSize: 13.5 }}>{n}</b>
                <div className="muted" style={{ fontSize: 12 }}>own data, users, settings</div>
              </div>
            ))}
          </div>
          <p className="muted small" style={{ marginTop: 10 }}>No client can see another client’s data. Support access is granted by the client and logged.</p>
        </Card>
        <Card title="Modules · Client D">
          {modules.map((m) => (
            <div className="list-row" key={m.module}>
              <span className="grow">{m.module}</span>
              <button
                type="button"
                role="switch"
                aria-checked={m.on}
                aria-label={m.module}
                onClick={() => toggle(m.module)}
                style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer' }}
              >
                <Badge tone={m.on ? 'grn' : 'gry'}>{m.on ? 'On' : 'Off'}</Badge>
              </button>
            </div>
          ))}
          <p className="muted" style={{ fontSize: 12.5, marginTop: 6 }}>Trial ends 31 December</p>
        </Card>
      </div>
    </>
  );
}

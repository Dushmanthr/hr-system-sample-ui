import { useState } from 'react';
import { Badge, Button, Card, InfoList, KpiGrid, PageHeader, type Tone } from '@/components/ui';
import { DataTable } from '@/components/DataTable';
import { calendarDays, entitlementExamples, leaveKpis, leaveRequests, teamCalendar } from '@/data/mock';
import type { CalendarRow, LeaveRequest } from '@/data/types';

const MARK: Record<CalendarRow['marks'][number], { label: string; tone: Tone }> = {
  holiday: { label: 'Holiday', tone: 'grn' },
  requested: { label: 'Requested', tone: 'blu' },
  sick: { label: 'Sick', tone: 'red' },
  bank: { label: 'Bank hol.', tone: 'gry' },
};

export default function Leave() {
  const [requests, setRequests] = useState<LeaveRequest[]>(leaveRequests);
  const decide = (id: string, decision: LeaveRequest['decision']) =>
    setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, decision } : r)));
  const waiting = requests.filter((r) => !r.decision).length;

  return (
    <>
      <PageHeader
        title="Leave and holiday"
        subtitle="Northgate Retail · York store · manager view"
        actions={
          <>
            <Button>Record sickness</Button>
            <Button variant="primary">Book leave</Button>
          </>
        }
      />
      <KpiGrid items={leaveKpis.map((k) => (k.label === 'Requests waiting' ? { ...k, value: String(waiting), tone: waiting ? 'amb' : undefined } : k))} />

      <Card title="Requests to approve">
        <DataTable
          caption="Leave requests to approve"
          rows={requests}
          rowKey={(r) => r.id}
          columns={[
            { header: 'Employee', primary: true, render: (r) => r.employee },
            { header: 'Dates', render: (r) => r.dates },
            { header: 'Days', render: (r) => r.days },
            { header: 'Type', render: (r) => r.type },
            { header: 'Balance after', render: (r) => r.balanceAfter },
            {
              header: '',
              render: (r) =>
                r.decision ? (
                  <Badge tone={r.decision === 'Approved' ? 'grn' : 'red'}>{r.decision}</Badge>
                ) : (
                  <div className="row" style={{ justifyContent: 'flex-end' }}>
                    <Button size="sm" variant="primary" onClick={() => decide(r.id, 'Approved')}>Approve</Button>
                    <Button size="sm" onClick={() => decide(r.id, 'Rejected')}>Reject</Button>
                  </div>
                ),
            },
          ]}
        />
      </Card>

      <Card
        title="Team calendar · December"
        actions={
          <>
            <Button size="sm" ariaLabel="Previous period">‹</Button>
            <Button size="sm" ariaLabel="Next period">›</Button>
          </>
        }
      >
        <div className="table-wrap" style={{ overflowX: 'auto' }}>
          <table className="cal">
            <caption className="sr-only">York store team calendar</caption>
            <thead>
              <tr>
                <th scope="col">York store</th>
                {calendarDays.map((d) => <th scope="col" key={d}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {teamCalendar.map((row) => (
                <tr key={row.employee}>
                  <th scope="row" style={{ color: 'var(--ink)' }}>{row.employee}</th>
                  {calendarDays.map((d, i) => (
                    <td key={d}>{row.marks[i] && <Badge tone={MARK[row.marks[i]].tone}>{MARK[row.marks[i]].label}</Badge>}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid-2">
        <Card title="Entitlement calculator">
          {entitlementExamples.map((e) => (
            <div className="list-row" key={e.title}>
              <div className="grow">
                <b>{e.title}</b> · {e.detail}
                <div className="muted">{e.rule}</div>
              </div>
              <b>{e.result}</b>
            </div>
          ))}
          <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>UK rules, set per company and confirmed by HR. Illustrative examples.</p>
        </Card>
        <Card title="Balances · York store">
          <InfoList items={[
            { label: 'Holiday year', value: '1 Jan – 31 Dec' },
            { label: 'Team allowance used', value: '78%' },
            { label: 'Most staff off at once', value: '3 (limit 4)' },
            { label: 'Carry-over allowed', value: 'Up to 5 days' },
          ]} />
        </Card>
      </div>
    </>
  );
}

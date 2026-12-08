import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui';
import './employee-app.css';

const TABS = ['Home', 'Rota', 'Holiday', 'Pay', 'Me'] as const;

/**
 * Employee self-service home. Full width on phones; shown in a phone-sized
 * column on larger screens so it previews like the mobile app.
 */
export default function EmployeeApp() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Home');

  return (
    <div className="ea-page">
      <div className="ea-phone">
        <div className="ea-ribbon">
          <Badge tone="org">SAMPLE SCREEN</Badge>
          <span className="muted">Illustrative data</span>
          <span className="spacer" />
          <Link to="/">HR view</Link>
        </div>
        <header className="ea-hero">
          <div className="ea-place">Northgate Retail · York store</div>
          <h1>Good morning, Sam</h1>
        </header>

        <main className="ea-body">
          <section className="ea-card ea-shift">
            <div className="muted small">Next shift</div>
            <div className="ea-big">Tomorrow · 09:00–17:30</div>
            <div className="muted small">York store · 30 min break</div>
          </section>

          <div className="ea-two">
            <section className="ea-card">
              <div className="muted small">Holiday left</div>
              <div className="ea-num">7.5 days</div>
            </section>
            <section className="ea-card">
              <div className="muted small">Latest payslip</div>
              <div className="ea-big" style={{ fontSize: 16 }}>28 November</div>
              <a href="#payslip" className="small" style={{ fontWeight: 600 }}>View</a>
            </section>
          </div>

          <div className="ea-two">
            <button type="button" className="btn primary ea-action">Request leave</button>
            <button type="button" className="btn ea-action">Report sickness</button>
          </div>

          <section className="ea-card">
            <b>To do</b>
            <div className="list-row"><span className="grow">Read updated handbook</span><Badge tone="amb">Due Fri</Badge></div>
            <div className="list-row"><span className="grow">Fire safety refresher</span><Badge tone="blu">20 min</Badge></div>
            <div className="list-row"><span className="grow">Upload new visa document</span><Badge tone="red">Due 12 Dec</Badge></div>
          </section>
        </main>

        <nav className="ea-tabs" aria-label="App">
          {TABS.map((t) => (
            <button key={t} type="button" aria-current={t === tab ? 'page' : undefined} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

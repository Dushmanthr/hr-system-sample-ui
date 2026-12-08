import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type Tone = 'red' | 'amb' | 'grn' | 'blu' | 'gry' | 'org';

/** Small coloured status label. */
export function Badge({ tone = 'gry', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`badge tone-${tone}`}>{children}</span>;
}

type ButtonProps = {
  children: ReactNode;
  to?: string;
  variant?: 'default' | 'primary';
  size?: 'md' | 'sm';
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

/** Button that renders a router link when `to` is given, otherwise a real <button>. */
export function Button({ children, to, variant = 'default', size = 'md', onClick, disabled, ariaLabel }: ButtonProps) {
  const cls = ['btn', variant === 'primary' && 'primary', size === 'sm' && 'sm'].filter(Boolean).join(' ');
  if (to) {
    return (
      <Link className={cls} to={to} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div className="actions">{actions}</div>}
    </header>
  );
}

export function Card({ title, actions, children, className = '' }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      {(title || actions) && (
        <div className="card-head">
          {title && <h2>{title}</h2>}
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export type KpiItem = { label: string; value: string; note?: string; tone?: 'red' | 'amb' };

export function KpiGrid({ items }: { items: KpiItem[] }) {
  return (
    <div className="kpis">
      {items.map((k) => (
        <div key={k.label} className={`kpi ${k.tone ? `tone-text-${k.tone}` : ''}`}>
          <div className="kpi-label">{k.label}</div>
          <div className="kpi-value">{k.value}</div>
          {k.note && <div className="kpi-note muted">{k.note}</div>}
        </div>
      ))}
    </div>
  );
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="bar" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? `${v}%`}>
      <i style={{ width: `${v}%` }} />
    </div>
  );
}

export function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <div className="field-label">{label}</div>
      <div className="field-value">{value}</div>
    </div>
  );
}

export type InfoItem = { label: ReactNode; value: ReactNode };

/** Label on the left, value on the right; used for summary cards. */
export function InfoList({ items }: { items: InfoItem[] }) {
  return (
    <div>
      {items.map((it, i) => (
        <div className="list-row" key={i}>
          <span className="grow">{it.label}</span>
          <b>{it.value}</b>
        </div>
      ))}
    </div>
  );
}

export type Step = { label: string; tone: Tone; note?: string };

export function StepTracker({ steps }: { steps: Step[] }) {
  return (
    <ol className="steps" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {steps.map((s) => (
        <li className="step" key={s.label}>
          <Badge tone={s.tone}>{s.label}</Badge>
          {s.note && <div className="muted">{s.note}</div>}
        </li>
      ))}
    </ol>
  );
}

export function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="select-wrap">
      {label}
      <select className="select">
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: readonly T[]; value: T; onChange: (t: T) => void; label: string }) {
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map((t) => (
        <button key={t} type="button" role="tab" className="tab" aria-selected={t === value} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}

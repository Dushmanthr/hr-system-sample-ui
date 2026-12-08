import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Badge } from '@/components/ui';
import { BellIcon, CloseIcon, MenuIcon, SearchIcon } from '@/components/icons';
import type { NavGroup } from './navigation';

type Props = {
  nav: NavGroup[];
  variant?: 'client' | 'platform';
  ribbonNote?: string;
  children: ReactNode;
};

/**
 * Sidebar + top bar + sample ribbon. On screens under 1024px the sidebar becomes
 * a slide-out drawer opened by the menu button.
 */
export function AppShell({ nav, variant = 'client', ribbonNote = '', children }: Props) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the drawer after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className={`shell ${open ? 'nav-open' : ''}`}>
      <nav className="sidebar" aria-label={variant === 'platform' ? 'Platform' : 'Main'}>
        <div className="brand">
          <div className="brand-logo">HR</div>
          <div>
            <div className="brand-name">HRM Cloud{variant === 'platform' ? ' · Platform' : ''}</div>
            <div className="brand-sub">working name</div>
          </div>
          <button type="button" className="icon-btn side-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>

        {variant === 'client' && (
          <div className="workspace">
            <span>Client workspace</span>
            <b>Northgate Retail Group</b>
            <span>3 companies · 9 sites</span>
          </div>
        )}

        {nav.map((g) => (
          <div key={g.group}>
            <div className="nav-group">{g.group}</div>
            {g.items.map((it) =>
              it.to ? (
                <NavLink key={it.label} to={it.to} end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  {it.label}
                </NavLink>
              ) : (
                <span key={it.label} className="nav-link disabled">
                  {it.label}
                </span>
              ),
            )}
          </div>
        ))}

        <div className="side-foot">
          {variant === 'client' ? <Link to="/platform">Platform admin console</Link> : <Link to="/">Back to client workspace</Link>}
        </div>
      </nav>
      <button type="button" className="overlay" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} />

      <div className="main">
        <div className="topbar">
          <button type="button" className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <MenuIcon />
          </button>
          <button type="button" className="scope-btn">
            <span className="full">All companies › </span>All sites ▾
          </button>
          <label className="search">
            <SearchIcon />
            <span className="sr-only">Search</span>
            <input type="search" placeholder="Search people, documents, tasks" />
          </label>
          <div className="spacer" />
          <button type="button" className="icon-btn" aria-label="Notifications, 7 unread">
            <BellIcon />
            <span className="dot">7</span>
          </button>
          <div className="profile">
            <div className="avatar">HM</div>
            <span className="name">HR Manager ▾</span>
          </div>
        </div>
        <div className="ribbon">
          <Badge tone="org">SAMPLE SCREEN</Badge>
          <span className="muted">{ribbonNote}Concept for a new UK SaaS HRM. Names and figures are illustrative.</span>
        </div>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

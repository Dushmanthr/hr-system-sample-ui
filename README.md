# HRM Cloud – Sample UI (React)

Responsive frontend for the proposed UK SaaS HRM (working name **HRM Cloud**).
It turns the 11 sample screens into maintainable React code. **Frontend only**:
all names and figures are illustrative mock data, and there is no backend, login or tenant logic yet.

## Run it

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Screens and routes

| Route | Screen |
|---|---|
| `/` | HR dashboard |
| `/recruitment` | Recruitment pipeline (tabs, offer approval) |
| `/onboarding` | New starters and checklist (select a starter) |
| `/contracts` | Contract preview, approval and e-signature status |
| `/compliance` | Compliance centre (visa / RTW / DBS / licence expiries, reminders) |
| `/leave` | Leave approvals (working approve/reject), team calendar, UK entitlement examples |
| `/performance` | Goals, KPIs, review cycle, one-to-ones |
| `/payroll` | Pay run steps, timesheet approval (working), pre-pay checks |
| `/leavers` | Termination and offboarding |
| `/platform` | Sharper Labs platform admin console (tenants, module toggles) |
| `/app` | Employee self-service mobile home |

## Project structure

```
src/
  main.tsx              app entry + router
  App.tsx               routes and layouts (client workspace / platform)
  styles/global.css     design tokens (colours, spacing) + all responsive rules
  layout/
    AppShell.tsx        sidebar, top bar, sample ribbon; sidebar becomes a drawer < 1024px
    navigation.ts       menu config (items without a route show as "soon")
  components/
    ui.tsx              Badge, Button, Card, PageHeader, KpiGrid, ProgressBar, Field,
                        InfoList, StepTracker, Select, Tabs
    DataTable.tsx       responsive table: normal table on desktop, stacked cards on phones
    icons.tsx           inline SVG icons
  data/
    types.ts            TypeScript types for every record
    mock.ts             all mock data – replace with API calls later
  pages/                one file per screen
```

## Responsive behaviour

- **> 1180px:** full layout with side-by-side panels.
- **≤ 1180px:** two-column panels stack into one column.
- **≤ 1024px (tablet):** sidebar becomes a slide-out drawer (menu button, Esc or tap outside to close).
- **≤ 720px (phone):** search hidden, KPIs in 2 columns, tables turn into cards
  (`primary` column becomes the card title, `hideOnMobile` columns are dropped),
  Kanban and calendar scroll sideways.
- `/app` is mobile-first; on larger screens it previews inside a phone-sized frame.

## How to extend

- **Change the look:** edit the CSS variables at the top of `src/styles/global.css`.
- **Add a screen:** create `src/pages/X.tsx`, add a `<Route>` in `App.tsx`, add a menu item in `layout/navigation.ts`.
- **Connect a backend:** replace imports from `@/data/mock` with fetch calls (TanStack Query is a good fit);
  the types in `data/types.ts` describe the expected API shapes.
- **Multi-tenant:** the workspace badge in `AppShell` is where the signed-in tenant name would come from;
  every API call should carry the tenant from the user's session, never from the URL.

## Not included yet

Authentication and roles, real data and calculations, form validation, tests, and i18n.
Suggested next additions: ESLint + Prettier, Vitest + Testing Library, and a component library
(e.g. shadcn/ui or MUI) if the team prefers ready-made dialogs, date pickers and data grids.

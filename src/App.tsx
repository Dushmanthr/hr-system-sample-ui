import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/layout/AppShell';
import { clientNav, platformNav } from '@/layout/navigation';
import Dashboard from '@/pages/Dashboard';
import Recruitment from '@/pages/Recruitment';
import Onboarding from '@/pages/Onboarding';
import Contracts from '@/pages/Contracts';
import Compliance from '@/pages/Compliance';
import Leave from '@/pages/Leave';
import Performance from '@/pages/Performance';
import Payroll from '@/pages/Payroll';
import Leavers from '@/pages/Leavers';
import PlatformConsole from '@/pages/PlatformConsole';
import EmployeeApp from '@/pages/EmployeeApp';

function ClientLayout() {
  return (
    <AppShell nav={clientNav}>
      <Outlet />
    </AppShell>
  );
}

function PlatformLayout() {
  return (
    <AppShell nav={platformNav} variant="platform" ribbonNote="Platform admin view; plans and prices not decided. ">
      <Outlet />
    </AppShell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="recruitment" element={<Recruitment />} />
        <Route path="onboarding" element={<Onboarding />} />
        <Route path="contracts" element={<Contracts />} />
        <Route path="compliance" element={<Compliance />} />
        <Route path="leave" element={<Leave />} />
        <Route path="performance" element={<Performance />} />
        <Route path="payroll" element={<Payroll />} />
        <Route path="leavers" element={<Leavers />} />
      </Route>
      <Route element={<PlatformLayout />}>
        <Route path="platform" element={<PlatformConsole />} />
      </Route>
      <Route path="app" element={<EmployeeApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

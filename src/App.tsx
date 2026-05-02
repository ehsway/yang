import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Certificates from './pages/Certificates';
import OccupationalHealth from './pages/OccupationalHealth';
import InjuryManagement from './pages/InjuryManagement';
import ExternalInspections from './pages/ExternalInspections';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import DataImport from './pages/admin/DataImport';
import EditDashboardData from './pages/admin/EditDashboardData';
import EditCertificates from './pages/admin/EditCertificates';
import EditOccupational from './pages/admin/EditOccupational';
import EditInjuries from './pages/admin/EditInjuries';
import EditInspections from './pages/admin/EditInspections';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const authed = sessionStorage.getItem('ehs-admin-auth') === 'true';
  if (!authed) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/occupational-health" element={<OccupationalHealth />} />
        <Route path="/injury-management" element={<InjuryManagement />} />
        <Route path="/external-inspections" element={<ExternalInspections />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AuthGuard><AdminDashboard /></AuthGuard>} />
        <Route path="/admin/import" element={<AuthGuard><DataImport /></AuthGuard>} />
        <Route path="/admin/edit-dashboard" element={<AuthGuard><EditDashboardData /></AuthGuard>} />
        <Route path="/admin/edit-certificates" element={<AuthGuard><EditCertificates /></AuthGuard>} />
        <Route path="/admin/edit-occupational" element={<AuthGuard><EditOccupational /></AuthGuard>} />
        <Route path="/admin/edit-injuries" element={<AuthGuard><EditInjuries /></AuthGuard>} />
        <Route path="/admin/edit-inspections" element={<AuthGuard><EditInspections /></AuthGuard>} />
      </Routes>
    </HashRouter>
  );
}

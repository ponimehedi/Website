import { Routes, Route } from 'react-router-dom';
import LandingLayout from './layouts/LandingLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/landing/Home';
import Login from './pages/auth/Login';

import Overview from './pages/dashboard/Overview';
import CaseStudyManager from './pages/dashboard/CaseStudyManager';
import LeadsCRM from './pages/dashboard/LeadsCRM';
import ServicesManager from './pages/dashboard/ServicesManager';
import SecurityCenter from './pages/dashboard/SecurityCenter';
import TeamManager from './pages/dashboard/TeamManager';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingLayout />}>
        <Route index element={<Home />} />
      </Route>
      
      <Route path="/login" element={<Login />} />
      
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="case-studies" element={<CaseStudyManager />} />
        <Route path="team" element={<TeamManager />} />
        <Route path="leads" element={<LeadsCRM />} />
        <Route path="services" element={<ServicesManager />} />
        <Route path="security" element={<SecurityCenter />} />
      </Route>
    </Routes>
  );
}

export default App;

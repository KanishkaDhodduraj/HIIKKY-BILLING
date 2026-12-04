import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminLayout from './layouts/AdminLayout';
import DashboardPage from './pages/DashboardPage';
import OwnersPage from './pages/OwnersPage';
import OrganizationsPage from './pages/OrganizationsPage';
import AccountsPage from './pages/AccountsPage';
import ProfilePage from './pages/ProfilePage';
import RequestsPage from './pages/BusinessRequestsPage';
import GatewaysPage from './pages/GatewaysPage';
import AnalyticsPage from './pages/AnalyticsPage';
import RevenuePage from './pages/RevenuePage';
import SupportPage from './pages/SupportPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import PlansPage from './pages/PlansPage';
import ReportsPage from './pages/ReportsPage';
import StudentsPage from './pages/StudentsPage';
import { Listing } from './pages/AdminPages';
import './styles/index.css';

function RoleHome() { return <Navigate to="/admin/dashboard" replace />; }
function App() {
  return <AuthProvider><BrowserRouter><Routes>
    <Route path="/" element={<RoleHome/>}/>
    <Route path="/admin" element={<AdminLayout/>}>
      <Route index element={<RoleHome/>}/><Route path="dashboard" element={<DashboardPage/>}/><Route path="business-requests" element={<RequestsPage/>}/><Route path="students" element={<StudentsPage/>}/>
      <Route path="owners" element={<OwnersPage/>}/><Route path="plans" element={<PlansPage/>}/><Route path="analytics" element={<AnalyticsPage/>}/><Route path="revenue" element={<RevenuePage/>}/><Route path="support" element={<SupportPage/>}/><Route path="accounts" element={<AccountsPage/>}/><Route path="notifications" element={<NotificationsPage/>}/><Route path="settings" element={<SettingsPage/>}/><Route path="reports" element={<ReportsPage/>}/>
      <Route path="payment-gateway" element={<GatewaysPage/>}/><Route path="organizations" element={<OrganizationsPage/>}/><Route path="profile" element={<ProfilePage/>}/>
    </Route><Route path="*" element={<RoleHome/>}/>
  </Routes></BrowserRouter></AuthProvider>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

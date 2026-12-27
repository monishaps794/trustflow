import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/auth/LoginPage';
import AdminLoginPage from './pages/auth/AdminLoginPage';
import './styles.css';

const UserDashboard = lazy(() => import('./pages/user/UserDashboard'));
const UserTransactions = lazy(() => import('./pages/user/UserTransactions'));
const UserSecurityLog = lazy(() => import('./pages/user/UserSecurityLog'));
const UserProfile = lazy(() => import('./pages/user/UserProfile'));
const UserSettings = lazy(() => import('./pages/user/UserSettings'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminLoginMonitoring = lazy(() => import('./pages/admin/AdminLoginMonitoring'));
const AdminTransactions = lazy(() => import('./pages/admin/AdminTransactions'));
const AdminAlerts = lazy(() => import('./pages/admin/AdminAlerts'));
const AdminSecurityAlerts = lazy(() => import('./pages/admin/AdminSecurityAlerts'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));
const AdminNotifications = lazy(() => import('./pages/admin/AdminNotifications'));
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Suspense fallback={<div className="loading">Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />

            <Route path="/user" element={<ProtectedRoute requiredRole="USER"><UserDashboard /></ProtectedRoute>} />
            <Route path="/user/transactions" element={<ProtectedRoute requiredRole="USER"><UserTransactions /></ProtectedRoute>} />
            <Route path="/user/transactions/new" element={<ProtectedRoute requiredRole="USER"><UserTransactions /></ProtectedRoute>} />
            <Route path="/user/security" element={<ProtectedRoute requiredRole="USER"><UserSecurityLog /></ProtectedRoute>} />
            <Route path="/user/profile" element={<ProtectedRoute requiredRole="USER"><UserProfile /></ProtectedRoute>} />
            <Route path="/user/settings" element={<ProtectedRoute requiredRole="USER"><UserSettings /></ProtectedRoute>} />

            <Route path="/admin" element={<ProtectedRoute requiredRole="ADMIN"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute requiredRole="ADMIN"><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin/logins" element={<ProtectedRoute requiredRole="ADMIN"><AdminLoginMonitoring /></ProtectedRoute>} />
            <Route path="/admin/transactions" element={<ProtectedRoute requiredRole="ADMIN"><AdminTransactions /></ProtectedRoute>} />
            <Route path="/admin/alerts" element={<ProtectedRoute requiredRole="ADMIN"><AdminAlerts /></ProtectedRoute>} />
            <Route path="/admin/security-alerts" element={<ProtectedRoute requiredRole="ADMIN"><AdminSecurityAlerts /></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute requiredRole="ADMIN"><AdminReports /></ProtectedRoute>} />
            <Route path="/admin/audit-notifications" element={<ProtectedRoute requiredRole="ADMIN"><AdminNotifications /></ProtectedRoute>} />
            <Route path="/admin/profile" element={<ProtectedRoute requiredRole="ADMIN"><AdminProfile /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute requiredRole="ADMIN"><AdminSettings /></ProtectedRoute>} />
          </Routes>
        </Suspense>
      </NotificationProvider>
    </AuthProvider>
  );
}

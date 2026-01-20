import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { TenantDashboard } from './pages/TenantDashboard';
import { Properties } from './pages/Properties';
import { Tenants } from './pages/Tenants';
import { Payments } from './pages/Payments';
import { Bills } from './pages/Bills';
import { Reports } from './pages/Reports';
import { Announcements } from './pages/Announcements';
import { Settings } from './pages/Settings';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRole?: string }> = ({ 
  children, 
  allowedRole 
}) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to={user?.role === 'admin' ? '/admin' : '/tenant'} replace />;
  }

  return <>{children}</>;
};

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-primary-50/30 to-accent-50/30">
      <Sidebar />
      <div className="flex-1 overflow-y-auto w-full">
        <div className="lg:hidden h-16"></div>
        {children}
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <AdminDashboard />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/properties"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <Properties />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/tenants"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <Tenants />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <Payments />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/bills"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <Bills />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <Reports />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/announcements"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <Announcements />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute allowedRole="admin">
                <AppLayout>
                  <Settings />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/tenant"
            element={
              <ProtectedRoute allowedRole="tenant">
                <AppLayout>
                  <TenantDashboard />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/tenant/payments"
            element={
              <ProtectedRoute allowedRole="tenant">
                <AppLayout>
                  <Payments />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/tenant/bills"
            element={
              <ProtectedRoute allowedRole="tenant">
                <AppLayout>
                  <Bills />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/tenant/announcements"
            element={
              <ProtectedRoute allowedRole="tenant">
                <AppLayout>
                  <Announcements />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

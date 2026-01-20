import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Building2, 
  Users, 
  DollarSign, 
  FileText, 
  Bell, 
  Settings,
  LogOut,
  BarChart3,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const adminLinks = [
    { to: '/admin', icon: Home, label: 'Dashboard' },
    { to: '/admin/properties', icon: Building2, label: 'Properties' },
    { to: '/admin/tenants', icon: Users, label: 'Tenants' },
    { to: '/admin/payments', icon: DollarSign, label: 'Payments' },
    { to: '/admin/bills', icon: FileText, label: 'Bills' },
    { to: '/admin/reports', icon: BarChart3, label: 'Reports' },
    { to: '/admin/announcements', icon: Bell, label: 'Announcements' },
    { to: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const tenantLinks = [
    { to: '/tenant', icon: Home, label: 'Dashboard' },
    { to: '/tenant/payments', icon: DollarSign, label: 'Payments' },
    { to: '/tenant/bills', icon: FileText, label: 'Bills' },
    { to: '/tenant/announcements', icon: Bell, label: 'Announcements' },
  ];

  const links = user?.role === 'admin' ? adminLinks : tenantLinks;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl shadow-lg"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40
        h-screen w-64 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col shadow-2xl
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
      <div className="p-6 border-b border-gray-700/50 bg-gradient-to-r from-primary-900/20 to-accent-900/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-primary-500 to-accent-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-glow animate-float">
            <span className="text-xl font-bold text-white">RM</span>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">RM Property</h1>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
          <p className="text-sm text-gray-300 font-medium">{user?.name}</p>
          <p className="text-xs text-primary-400 mt-1 font-semibold">{user?.role === 'admin' ? 'Administrator' : 'Tenant'}</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 group ${
                isActive
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white hover:translate-x-1'
              }`
            }
          >
            <link.icon className={`w-5 h-5 mr-3 transition-transform duration-300 ${
              'group-hover:scale-110'
            }`} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-700/50 bg-gradient-to-r from-primary-900/10 to-accent-900/10">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-300 hover:bg-red-500/20 hover:text-red-400 rounded-xl transition-all duration-300 group border border-transparent hover:border-red-500/30"
        >
          <LogOut className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform duration-300" />
          Logout
        </button>
      </div>
      </div>
    </>
  );
};

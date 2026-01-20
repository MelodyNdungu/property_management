import React, { useState } from 'react';
import { Save, User, Lock, Bell, FileText, Shield } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const Settings: React.FC = () => {
  const [profileForm, setProfileForm] = useState({
    name: 'Admin User',
    email: 'admin@propertymanager.co.ke',
    phone: '+254712345678',
    company: 'Property Management Ltd',
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    rentReminders: true,
    paymentAlerts: true,
    maintenanceAlerts: true,
  });

  const [systemSettings, setSystemSettings] = useState({
    paybillNumber: '400200',
    tillNumber: '567890',
    lateFeePercentage: '5',
    gracePeriodDays: '5',
    currency: 'KES',
  });

  const handleSaveProfile = () => {
    alert('Profile updated successfully!');
  };

  const handleChangePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Password changed successfully!');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleSaveNotifications = () => {
    alert('Notification settings saved!');
  };

  const handleSaveSystemSettings = () => {
    alert('System settings saved!');
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and system preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-primary-100 p-2 rounded-lg">
              <User className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
              <p className="text-sm text-gray-600">Update your personal details</p>
            </div>
          </div>

          <div className="space-y-4">
            <Input
              label="Full Name"
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={profileForm.email}
              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
            />
            <Input
              label="Phone Number"
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
            />
            <Input
              label="Company Name"
              value={profileForm.company}
              onChange={(e) => setProfileForm({ ...profileForm, company: e.target.value })}
            />
            <Button variant="primary" onClick={handleSaveProfile} className="w-full">
              <Save className="w-4 h-4 mr-2" />
              Save Profile
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-red-100 p-2 rounded-lg">
              <Lock className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Change Password</h3>
              <p className="text-sm text-gray-600">Update your password regularly</p>
            </div>
          </div>

          <div className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
            />
            <Input
              label="New Password"
              type="password"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
            />
            <Button variant="danger" onClick={handleChangePassword} className="w-full">
              <Lock className="w-4 h-4 mr-2" />
              Change Password
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Bell className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
              <p className="text-sm text-gray-600">Manage notification preferences</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Email Notifications</label>
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications}
                onChange={(e) => setNotificationSettings({ ...notificationSettings, emailNotifications: e.target.checked })}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">SMS Notifications</label>
              <input
                type="checkbox"
                checked={notificationSettings.smsNotifications}
                onChange={(e) => setNotificationSettings({ ...notificationSettings, smsNotifications: e.target.checked })}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Rent Reminders</label>
              <input
                type="checkbox"
                checked={notificationSettings.rentReminders}
                onChange={(e) => setNotificationSettings({ ...notificationSettings, rentReminders: e.target.checked })}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Payment Alerts</label>
              <input
                type="checkbox"
                checked={notificationSettings.paymentAlerts}
                onChange={(e) => setNotificationSettings({ ...notificationSettings, paymentAlerts: e.target.checked })}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Maintenance Alerts</label>
              <input
                type="checkbox"
                checked={notificationSettings.maintenanceAlerts}
                onChange={(e) => setNotificationSettings({ ...notificationSettings, maintenanceAlerts: e.target.checked })}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </div>
            <Button variant="primary" onClick={handleSaveNotifications} className="w-full">
              <Save className="w-4 h-4 mr-2" />
              Save Preferences
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-100 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">System Settings</h3>
              <p className="text-sm text-gray-600">Configure payment and billing</p>
            </div>
          </div>

          <div className="space-y-4">
            <Input
              label="M-Pesa Paybill Number"
              value={systemSettings.paybillNumber}
              onChange={(e) => setSystemSettings({ ...systemSettings, paybillNumber: e.target.value })}
            />
            <Input
              label="M-Pesa Till Number"
              value={systemSettings.tillNumber}
              onChange={(e) => setSystemSettings({ ...systemSettings, tillNumber: e.target.value })}
            />
            <Input
              label="Late Fee Percentage (%)"
              type="number"
              value={systemSettings.lateFeePercentage}
              onChange={(e) => setSystemSettings({ ...systemSettings, lateFeePercentage: e.target.value })}
            />
            <Input
              label="Grace Period (Days)"
              type="number"
              value={systemSettings.gracePeriodDays}
              onChange={(e) => setSystemSettings({ ...systemSettings, gracePeriodDays: e.target.value })}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={systemSettings.currency}
                onChange={(e) => setSystemSettings({ ...systemSettings, currency: e.target.value })}
              >
                <option value="KES">KES - Kenyan Shilling</option>
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
              </select>
            </div>
            <Button variant="primary" onClick={handleSaveSystemSettings} className="w-full">
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Data & Security</h3>
            <p className="text-sm text-gray-600">Manage your data and security settings</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="secondary" className="w-full">
            Export Data
          </Button>
          <Button variant="secondary" className="w-full">
            View Audit Logs
          </Button>
          <Button variant="danger" className="w-full">
            Delete Account
          </Button>
        </div>
      </Card>
    </div>
  );
};

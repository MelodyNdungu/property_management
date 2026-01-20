import React from 'react';
import { Home, DollarSign, FileText, AlertCircle, Download } from 'lucide-react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { mockRentBalances, mockBills, mockPayments, mockAnnouncements } from '../services/mockData';

export const TenantDashboard: React.FC = () => {
  const tenantId = 't1';
  const rentBalance = mockRentBalances.find(rb => rb.tenantId === tenantId);
  const tenantBills = mockBills.filter(b => b.tenantId === tenantId);
  const tenantPayments = mockPayments.filter(p => p.tenantId === tenantId).slice(0, 5);
  const announcements = mockAnnouncements.filter(a => !a.targetRole || a.targetRole === 'tenant').slice(0, 3);

  const getBillStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="success">Paid</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'overdue':
        return <Badge variant="danger">Overdue</Badge>;
      default:
        return <Badge variant="info">{status}</Badge>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your property overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Monthly Rent</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                KES {rentBalance?.totalRent.toLocaleString()}
              </p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <Home className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Current Balance</p>
              <p className={`text-2xl font-bold mt-1 ${
                rentBalance?.balance === 0 ? 'text-green-600' : 
                rentBalance?.balance! > 0 ? 'text-red-600' : 'text-blue-600'
              }`}>
                KES {Math.abs(rentBalance?.balance || 0).toLocaleString()}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${
              rentBalance?.balance === 0 ? 'bg-green-500' : 
              rentBalance?.balance! > 0 ? 'bg-red-500' : 'bg-blue-500'
            }`}>
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {rentBalance?.balance === 0 ? 'Fully Paid' : 
             rentBalance?.balance! > 0 ? 'Arrears' : 'Overpayment'}
          </p>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Bills</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {tenantBills.filter(b => b.status !== 'paid').length}
              </p>
            </div>
            <div className="bg-yellow-500 p-3 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Payments">
          <div className="space-y-3">
            {tenantPayments.length > 0 ? (
              tenantPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">KES {payment.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(payment.paymentDate).toLocaleDateString()}
                    </p>
                    {payment.mpesaReference && (
                      <p className="text-xs text-gray-500">Ref: {payment.mpesaReference}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success">{payment.status}</Badge>
                    <Button size="sm" variant="secondary">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No payments yet</p>
            )}
          </div>
        </Card>

        <Card title="Bills">
          <div className="space-y-3">
            {tenantBills.length > 0 ? (
              tenantBills.map((bill) => (
                <div key={bill.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 capitalize">
                      {bill.type.replace('_', ' ')}
                    </p>
                    <p className="text-sm text-gray-600">KES {bill.amount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">
                      Due: {new Date(bill.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  {getBillStatusBadge(bill.status)}
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No bills</p>
            )}
          </div>
        </Card>
      </div>

      <Card title="Announcements">
        <div className="space-y-3">
          {announcements.length > 0 ? (
            announcements.map((announcement) => (
              <div key={announcement.id} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{announcement.message}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No announcements</p>
          )}
        </div>
      </Card>
    </div>
  );
};

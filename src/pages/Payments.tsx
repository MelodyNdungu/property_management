import React, { useState } from 'react';
import { Plus, Download, Search } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Input } from '../components/Input';
import { mockPayments, mockTenants, mockUnits } from '../services/mockData';

export const Payments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'failed':
        return <Badge variant="danger">Failed</Badge>;
      default:
        return <Badge variant="info">{status}</Badge>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600 mt-1">Track and manage rent payments</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Record Payment
        </Button>
      </div>

      <Card>
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search by tenant name, unit, or M-Pesa reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="secondary">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tenant</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Unit</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Method</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Reference</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockPayments.map((payment) => {
                const tenant = mockTenants.find(t => t.id === payment.tenantId);
                const unit = mockUnits.find(u => u.id === payment.unitId);

                return (
                  <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {new Date(payment.paymentDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">{tenant?.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{unit?.houseNumber}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                      KES {payment.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 capitalize">
                      {payment.paymentMethod}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {payment.mpesaReference || payment.paybillNumber || payment.tillNumber || '-'}
                    </td>
                    <td className="py-3 px-4">{getPaymentStatusBadge(payment.status)}</td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="secondary">
                        <Download className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Collected (This Month)</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              KES {mockPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Payments</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{mockPayments.length}</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">M-Pesa Payments</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {mockPayments.filter(p => p.paymentMethod === 'mpesa').length}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

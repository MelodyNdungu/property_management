import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { mockBills, mockTenants, mockUnits } from '../services/mockData';

export const Bills: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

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

  const filteredBills = filterStatus === 'all' 
    ? mockBills 
    : mockBills.filter(b => b.status === filterStatus);

  const totalBills = mockBills.reduce((sum, b) => sum + b.amount, 0);
  const paidBills = mockBills.filter(b => b.status === 'paid').reduce((sum, b) => sum + b.amount, 0);
  const pendingBills = mockBills.filter(b => b.status === 'pending').reduce((sum, b) => sum + b.amount, 0);
  const overdueBills = mockBills.filter(b => b.status === 'overdue').reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bills</h1>
          <p className="text-gray-600 mt-1">Manage utility bills and service charges</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Bill
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Bills</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              KES {totalBills.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Paid</p>
            <p className="text-2xl font-bold text-green-600 mt-2">
              KES {paidBills.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-2xl font-bold text-yellow-600 mt-2">
              KES {pendingBills.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Overdue</p>
            <p className="text-2xl font-bold text-red-600 mt-2">
              KES {overdueBills.toLocaleString()}
            </p>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex gap-4 mb-6">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={filterStatus === 'all' ? 'primary' : 'secondary'}
              onClick={() => setFilterStatus('all')}
            >
              All
            </Button>
            <Button
              size="sm"
              variant={filterStatus === 'pending' ? 'primary' : 'secondary'}
              onClick={() => setFilterStatus('pending')}
            >
              Pending
            </Button>
            <Button
              size="sm"
              variant={filterStatus === 'paid' ? 'primary' : 'secondary'}
              onClick={() => setFilterStatus('paid')}
            >
              Paid
            </Button>
            <Button
              size="sm"
              variant={filterStatus === 'overdue' ? 'primary' : 'secondary'}
              onClick={() => setFilterStatus('overdue')}
            >
              Overdue
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tenant</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Unit</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Due Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBills.map((bill) => {
                const tenant = mockTenants.find(t => t.id === bill.tenantId);
                const unit = mockUnits.find(u => u.id === bill.unitId);

                return (
                  <tr key={bill.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{tenant?.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{unit?.houseNumber}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 capitalize">
                      {bill.type.replace('_', ' ')}
                    </td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                      KES {bill.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {new Date(bill.dueDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">{getBillStatusBadge(bill.status)}</td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="secondary">
                        Mark Paid
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

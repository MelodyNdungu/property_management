import React, { useState } from 'react';
import { Download, FileText, Calendar } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { mockPayments, mockBills, mockRentBalances, mockTenants, mockUnits } from '../services/mockData';
import { exportToPDF, exportToExcel } from '../utils/exportUtils';

export const Reports: React.FC = () => {
  const [reportType, setReportType] = useState<string>('rent');
  const [dateRange, setDateRange] = useState<string>('month');

  const totalRentCollected = mockPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalArrears = mockRentBalances.reduce((sum, rb) => sum + rb.arrears, 0);
  const totalBillsCollected = mockBills.filter(b => b.status === 'paid').reduce((sum, b) => sum + b.amount, 0);
  const occupancyRate = (mockTenants.length / 10) * 100;

  const getReportData = (type: string) => {
    switch (type) {
      case 'rent':
        return mockPayments.map(p => {
          const tenant = mockTenants.find(t => t.id === p.tenantId);
          return {
            Date: new Date(p.paymentDate).toLocaleDateString(),
            Tenant: tenant?.name || 'Unknown',
            Amount: `KES ${p.amount.toLocaleString()}`,
            Method: p.paymentMethod,
            Reference: p.mpesaReference || 'N/A',
          };
        });
      case 'arrears':
        return mockRentBalances.filter(rb => rb.arrears > 0).map(rb => ({
          Tenant: mockTenants.find(t => t.id === rb.tenantId)?.name || 'Unknown',
          Unit: mockTenants.find(t => t.id === rb.tenantId)?.houseNumber || 'N/A',
          Arrears: `KES ${rb.arrears.toLocaleString()}`,
          'Last Payment': rb.lastPaymentDate ? new Date(rb.lastPaymentDate).toLocaleDateString() : 'N/A',
        }));
      case 'bills':
        return mockBills.map(b => {
          const tenant = mockTenants.find(t => t.id === b.tenantId);
          return {
            Type: b.type,
            Unit: tenant?.houseNumber || 'N/A',
            Amount: `KES ${b.amount.toLocaleString()}`,
            Status: b.status,
            'Due Date': new Date(b.dueDate).toLocaleDateString(),
          };
        });
      case 'occupancy':
        return mockUnits.map(u => ({
          'House Number': u.houseNumber,
          Status: u.status,
          Rent: `KES ${u.rentAmount.toLocaleString()}`,
          Bedrooms: u.bedrooms || 'N/A',
          Bathrooms: u.bathrooms || 'N/A',
        }));
      default:
        return [];
    }
  };

  const handleExportPDF = (type: string) => {
    const data = getReportData(type);
    const title = reports.find(r => r.type === type)?.title || 'Report';
    exportToPDF(title, data, `${type}-report-${dateRange}`);
  };

  const handleExportExcel = (type: string) => {
    const data = getReportData(type);
    exportToExcel(data, `${type}-report-${dateRange}`);
  };

  const reports = [
    {
      title: 'Rent Collection Report',
      description: 'Detailed rent collection summary',
      type: 'rent',
      icon: FileText,
    },
    {
      title: 'Arrears Report',
      description: 'Outstanding rent payments',
      type: 'arrears',
      icon: FileText,
    },
    {
      title: 'Bills Summary',
      description: 'Utility bills and service charges',
      type: 'bills',
      icon: FileText,
    },
    {
      title: 'Occupancy Report',
      description: 'Property occupancy statistics',
      type: 'occupancy',
      icon: FileText,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600 mt-1">Generate and export property reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Collected</p>
            <p className="text-2xl font-bold text-green-600 mt-2">
              KES {totalRentCollected.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Arrears</p>
            <p className="text-2xl font-bold text-red-600 mt-2">
              KES {totalArrears.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Bills Collected</p>
            <p className="text-2xl font-bold text-blue-600 mt-2">
              KES {totalBillsCollected.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600">Occupancy Rate</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {occupancyRate.toFixed(0)}%
            </p>
          </div>
        </Card>
      </div>

      <Card title="Generate Reports">
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Report Type
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="rent">Rent Collection</option>
                <option value="arrears">Arrears</option>
                <option value="bills">Bills Summary</option>
                <option value="occupancy">Occupancy</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date Range
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <Button variant="primary" onClick={() => handleExportPDF(reportType)}>
              <Download className="w-4 h-4 mr-2" />
              Export as PDF
            </Button>
            <Button variant="secondary" onClick={() => handleExportExcel(reportType)}>
              <Download className="w-4 h-4 mr-2" />
              Export as Excel
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <Card key={report.type}>
            <div className="flex items-start gap-4">
              <div className="bg-primary-100 p-3 rounded-lg">
                <report.icon className="w-6 h-6 text-primary-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{report.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="primary" onClick={() => handleExportPDF(report.type)}>
                    <Download className="w-3 h-3 mr-1" />
                    PDF
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => handleExportExcel(report.type)}>
                    <Download className="w-3 h-3 mr-1" />
                    Excel
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

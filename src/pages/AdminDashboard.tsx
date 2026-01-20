import React from 'react';
import { Building2, Users, DollarSign, AlertCircle } from 'lucide-react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { mockProperties, mockUnits, mockTenants, mockRentBalances } from '../services/mockData';

export const AdminDashboard: React.FC = () => {
  const totalProperties = mockProperties.length;
  const totalUnits = mockUnits.length;
  const occupiedUnits = mockUnits.filter(u => u.status === 'occupied').length;
  const totalTenants = mockTenants.length;
  
  const totalRentExpected = mockRentBalances.reduce((sum, rb) => sum + rb.totalRent, 0);
  const totalRentCollected = mockRentBalances.reduce((sum, rb) => sum + rb.totalPaid, 0);
  const totalArrears = mockRentBalances.reduce((sum, rb) => sum + rb.arrears, 0);
  const totalOverpayments = mockRentBalances.reduce((sum, rb) => sum + rb.overpayment, 0);

  const stats = [
    {
      title: 'Total Properties',
      value: totalProperties,
      icon: Building2,
      color: 'bg-blue-500',
    },
    {
      title: 'Occupied Units',
      value: `${occupiedUnits}/${totalUnits}`,
      icon: Users,
      color: 'bg-green-500',
    },
    {
      title: 'Rent Collected',
      value: `KES ${totalRentCollected.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-primary-500',
    },
    {
      title: 'Total Arrears',
      value: `KES ${totalArrears.toLocaleString()}`,
      icon: AlertCircle,
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 animate-fade-in">
      <div className="mb-4 sm:mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">Dashboard</h1>
        <p className="text-gray-600 mt-1 sm:mt-2 text-base sm:text-lg">Overview of your property management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <Card className="hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">{stat.title}</p>
                  <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mt-1 sm:mt-2 truncate">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 sm:p-4 rounded-2xl shadow-lg flex-shrink-0 ml-2`}>
                  <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Tenants">
          <div className="space-y-3">
            {mockTenants.slice(0, 5).map((tenant) => (
              <div key={tenant.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{tenant.name}</p>
                  <p className="text-sm text-gray-600">Unit: {tenant.houseNumber}</p>
                </div>
                <Badge variant={tenant.hasAcceptedAgreement ? 'success' : 'warning'}>
                  {tenant.hasAcceptedAgreement ? 'Active' : 'Pending'}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Rent Summary">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Expected Rent</span>
              <span className="font-semibold text-gray-900">KES {totalRentExpected.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-gray-700">Collected</span>
              <span className="font-semibold text-green-700">KES {totalRentCollected.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
              <span className="text-gray-700">Arrears</span>
              <span className="font-semibold text-red-700">KES {totalArrears.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Overpayments</span>
              <span className="font-semibold text-blue-700">KES {totalOverpayments.toLocaleString()}</span>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Properties Overview">
        <div className="space-y-3">
          {mockProperties.map((property) => {
            const propertyUnits = mockUnits.filter(u => u.propertyId === property.id);
            const occupiedCount = propertyUnits.filter(u => u.status === 'occupied').length;
            
            return (
              <div key={property.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{property.name}</p>
                  <p className="text-sm text-gray-600">{property.address}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Units: {propertyUnits.length}</p>
                  <p className="text-sm font-medium text-gray-900">
                    Occupied: {occupiedCount}/{propertyUnits.length}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

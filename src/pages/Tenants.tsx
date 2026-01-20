import React, { useState } from 'react';
import { Plus, Mail, Phone, Home, Calendar, Edit, Trash2 } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { Tenant, Unit } from '../types';
import { mockTenants, mockUnits } from '../services/mockData';

export const Tenants: React.FC = () => {
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [units] = useState<Unit[]>(mockUnits);
  const [showTenantModal, setShowTenantModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);
  const [deleteTenantId, setDeleteTenantId] = useState<string>('');

  const [tenantForm, setTenantForm] = useState({
    name: '',
    email: '',
    phone: '',
    unitId: '',
    moveInDate: '',
  });

  const availableUnits = units.filter(u => 
    u.status === 'vacant' || (editingTenant && u.id === editingTenant.unitId)
  );

  const handleAddTenant = () => {
    setEditingTenant(null);
    setTenantForm({ name: '', email: '', phone: '', unitId: '', moveInDate: '' });
    setShowTenantModal(true);
  };

  const handleEditTenant = (tenant: Tenant) => {
    setEditingTenant(tenant);
    setTenantForm({
      name: tenant.name,
      email: tenant.email,
      phone: tenant.phone,
      unitId: tenant.unitId || '',
      moveInDate: tenant.moveInDate ? new Date(tenant.moveInDate).toISOString().split('T')[0] : '',
    });
    setShowTenantModal(true);
  };

  const handleSaveTenant = () => {
    if (!tenantForm.name || !tenantForm.email || !tenantForm.phone) {
      alert('Please fill in all required fields');
      return;
    }

    const selectedUnit = units.find(u => u.id === tenantForm.unitId);

    if (editingTenant) {
      setTenants(tenants.map(t => 
        t.id === editingTenant.id 
          ? { 
              ...t, 
              name: tenantForm.name,
              email: tenantForm.email,
              phone: tenantForm.phone,
              unitId: tenantForm.unitId || undefined,
              houseNumber: selectedUnit?.houseNumber,
              moveInDate: tenantForm.moveInDate ? new Date(tenantForm.moveInDate) : undefined,
            }
          : t
      ));
    } else {
      const newTenant: Tenant = {
        id: Date.now().toString(),
        name: tenantForm.name,
        email: tenantForm.email,
        phone: tenantForm.phone,
        role: 'tenant',
        unitId: tenantForm.unitId || undefined,
        houseNumber: selectedUnit?.houseNumber,
        moveInDate: tenantForm.moveInDate ? new Date(tenantForm.moveInDate) : undefined,
        hasAcceptedAgreement: false,
        createdAt: new Date(),
      };
      setTenants([...tenants, newTenant]);
    }
    setShowTenantModal(false);
  };

  const handleDeleteTenant = (tenantId: string) => {
    setDeleteTenantId(tenantId);
    setShowDeleteModal(true);
  };

  const confirmDeleteTenant = () => {
    setTenants(tenants.filter(t => t.id !== deleteTenantId));
    setShowDeleteModal(false);
    setDeleteTenantId('');
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tenants</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Manage tenant information and assignments</p>
        </div>
        <div className="w-full sm:w-auto">
          <Button onClick={handleAddTenant} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Tenant
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {tenants.map((tenant) => {
          const unit = units.find(u => u.id === tenant.unitId);

          return (
            <Card key={tenant.id}>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{tenant.name}</h3>
                    <Badge variant={tenant.hasAcceptedAgreement ? 'success' : 'warning'}>
                      {tenant.hasAcceptedAgreement ? 'Active' : 'Pending Agreement'}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => handleEditTenant(tenant)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleDeleteTenant(tenant.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{tenant.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{tenant.phone}</span>
                  </div>
                  {tenant.houseNumber && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Home className="w-4 h-4" />
                      <span>Unit: {tenant.houseNumber}</span>
                    </div>
                  )}
                  {tenant.moveInDate && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Move-in: {new Date(tenant.moveInDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                {unit && (
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">Monthly Rent</p>
                    <p className="text-xl font-bold text-gray-900">
                      KES {unit.rentAmount.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        isOpen={showTenantModal}
        onClose={() => setShowTenantModal(false)}
        title={editingTenant ? 'Edit Tenant' : 'Add New Tenant'}
      >
        <div className="space-y-4">
          <Input
            label="Full Name *"
            placeholder="e.g., John Doe"
            value={tenantForm.name}
            onChange={(e) => setTenantForm({ ...tenantForm, name: e.target.value })}
          />
          <Input
            label="Email *"
            type="email"
            placeholder="e.g., john@email.com"
            value={tenantForm.email}
            onChange={(e) => setTenantForm({ ...tenantForm, email: e.target.value })}
          />
          <Input
            label="Phone Number *"
            placeholder="e.g., +254712345678"
            value={tenantForm.phone}
            onChange={(e) => setTenantForm({ ...tenantForm, phone: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assign Unit
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={tenantForm.unitId}
              onChange={(e) => setTenantForm({ ...tenantForm, unitId: e.target.value })}
            >
              <option value="">Select a unit (optional)</option>
              {availableUnits.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.houseNumber} - KES {unit.rentAmount.toLocaleString()}/month
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Move-in Date"
            type="date"
            value={tenantForm.moveInDate}
            onChange={(e) => setTenantForm({ ...tenantForm, moveInDate: e.target.value })}
          />
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowTenantModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveTenant} className="flex-1">
              {editingTenant ? 'Update' : 'Add'} Tenant
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Tenant"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete this tenant? This action cannot be undone.
          </p>
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDeleteTenant} className="flex-1">
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

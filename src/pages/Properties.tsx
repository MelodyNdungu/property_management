import React, { useState } from 'react';
import { Plus, Edit, Trash2, Home } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { Property, Unit } from '../types';
import { mockProperties, mockUnits } from '../services/mockData';

export const Properties: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [units, setUnits] = useState<Unit[]>(mockUnits);
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [showUnitModal, setShowUnitModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');
  const [deletePropertyId, setDeletePropertyId] = useState<string>('');
  
  const [propertyForm, setPropertyForm] = useState({
    name: '',
    address: '',
    description: '',
  });

  const [unitForm, setUnitForm] = useState({
    houseNumber: '',
    rentAmount: '',
    bedrooms: '',
    bathrooms: '',
  });

  const handleAddProperty = () => {
    setEditingProperty(null);
    setPropertyForm({ name: '', address: '', description: '' });
    setShowPropertyModal(true);
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setPropertyForm({
      name: property.name,
      address: property.address,
      description: property.description || '',
    });
    setShowPropertyModal(true);
  };

  const handleSaveProperty = () => {
    if (!propertyForm.name || !propertyForm.address) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingProperty) {
      setProperties(properties.map(p => 
        p.id === editingProperty.id 
          ? { ...p, ...propertyForm, updatedAt: new Date() }
          : p
      ));
    } else {
      const newProperty: Property = {
        id: Date.now().toString(),
        ...propertyForm,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setProperties([...properties, newProperty]);
    }
    setShowPropertyModal(false);
  };

  const handleDeleteProperty = (propertyId: string) => {
    setDeletePropertyId(propertyId);
    setShowDeleteModal(true);
  };

  const confirmDeleteProperty = () => {
    setProperties(properties.filter(p => p.id !== deletePropertyId));
    setUnits(units.filter(u => u.propertyId !== deletePropertyId));
    setShowDeleteModal(false);
    setDeletePropertyId('');
  };

  const handleAddUnit = (propertyId: string) => {
    setSelectedPropertyId(propertyId);
    setUnitForm({ houseNumber: '', rentAmount: '', bedrooms: '', bathrooms: '' });
    setShowUnitModal(true);
  };

  const handleSaveUnit = () => {
    if (!unitForm.houseNumber || !unitForm.rentAmount) {
      alert('Please fill in house number and rent amount');
      return;
    }

    const newUnit: Unit = {
      id: Date.now().toString(),
      propertyId: selectedPropertyId,
      houseNumber: unitForm.houseNumber,
      rentAmount: parseFloat(unitForm.rentAmount),
      status: 'vacant',
      bedrooms: unitForm.bedrooms ? parseInt(unitForm.bedrooms) : undefined,
      bathrooms: unitForm.bathrooms ? parseInt(unitForm.bathrooms) : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setUnits([...units, newUnit]);
    setShowUnitModal(false);
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Properties</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Manage your properties and units</p>
        </div>
        <div className="w-full sm:w-auto">
          <Button onClick={handleAddProperty} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Property
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {properties.map((property) => {
          const propertyUnits = units.filter(u => u.propertyId === property.id);
          const occupiedCount = propertyUnits.filter(u => u.status === 'occupied').length;
          const vacantCount = propertyUnits.filter(u => u.status === 'vacant').length;

          return (
            <Card key={property.id}>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary-100 p-2 rounded-lg">
                      <Home className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{property.name}</h3>
                      <p className="text-sm text-gray-600">{property.address}</p>
                      {property.description && (
                        <p className="text-sm text-gray-500 mt-1">{property.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => handleEditProperty(property)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleDeleteProperty(property.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{propertyUnits.length}</p>
                    <p className="text-xs text-gray-600">Total Units</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{occupiedCount}</p>
                    <p className="text-xs text-gray-600">Occupied</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-600">{vacantCount}</p>
                    <p className="text-xs text-gray-600">Vacant</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium text-gray-900">Units</h4>
                    <Button size="sm" variant="secondary" onClick={() => handleAddUnit(property.id)}>
                      <Plus className="w-3 h-3 mr-1" />
                      Add Unit
                    </Button>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {propertyUnits.map((unit) => (
                      <div key={unit.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <p className="font-medium text-sm text-gray-900">{unit.houseNumber}</p>
                          <p className="text-xs text-gray-600">
                            KES {unit.rentAmount.toLocaleString()}/month
                          </p>
                        </div>
                        <Badge variant={unit.status === 'occupied' ? 'success' : 'warning'}>
                          {unit.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        isOpen={showPropertyModal}
        onClose={() => setShowPropertyModal(false)}
        title={editingProperty ? 'Edit Property' : 'Add New Property'}
      >
        <div className="space-y-4">
          <Input
            label="Property Name *"
            placeholder="e.g., Kilimani Apartments"
            value={propertyForm.name}
            onChange={(e) => setPropertyForm({ ...propertyForm, name: e.target.value })}
          />
          <Input
            label="Address *"
            placeholder="e.g., Kilimani Road, Nairobi"
            value={propertyForm.address}
            onChange={(e) => setPropertyForm({ ...propertyForm, address: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={3}
              placeholder="Optional description"
              value={propertyForm.description}
              onChange={(e) => setPropertyForm({ ...propertyForm, description: e.target.value })}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowPropertyModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveProperty} className="flex-1">
              {editingProperty ? 'Update' : 'Create'} Property
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={showUnitModal}
        onClose={() => setShowUnitModal(false)}
        title="Add New Unit"
      >
        <div className="space-y-4">
          <Input
            label="House Number / Unit Code *"
            placeholder="e.g., A101"
            value={unitForm.houseNumber}
            onChange={(e) => setUnitForm({ ...unitForm, houseNumber: e.target.value })}
          />
          <Input
            label="Monthly Rent (KES) *"
            type="number"
            placeholder="e.g., 35000"
            value={unitForm.rentAmount}
            onChange={(e) => setUnitForm({ ...unitForm, rentAmount: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Bedrooms"
              type="number"
              placeholder="e.g., 2"
              value={unitForm.bedrooms}
              onChange={(e) => setUnitForm({ ...unitForm, bedrooms: e.target.value })}
            />
            <Input
              label="Bathrooms"
              type="number"
              placeholder="e.g., 2"
              value={unitForm.bathrooms}
              onChange={(e) => setUnitForm({ ...unitForm, bathrooms: e.target.value })}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowUnitModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveUnit} className="flex-1">
              Add Unit
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Property"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete this property? This will also delete all associated units. This action cannot be undone.
          </p>
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDeleteProperty} className="flex-1">
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

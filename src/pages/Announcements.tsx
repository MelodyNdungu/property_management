import React, { useState } from 'react';
import { Plus, Bell, Calendar, User } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { mockAnnouncements } from '../services/mockData';

export const Announcements: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600 mt-1">Send notices and reminders to tenants</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Announcement
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockAnnouncements.map((announcement) => (
          <Card key={announcement.id}>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Bell className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{announcement.title}</h3>
                  {announcement.targetRole && (
                    <Badge variant="info" className="mt-1">
                      {announcement.targetRole}
                    </Badge>
                  )}
                </div>
              </div>

              <p className="text-gray-700">{announcement.message}</p>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-200 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(announcement.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>Admin</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="flex-1">
                  Edit
                </Button>
                <Button size="sm" variant="danger" className="flex-1">
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { UserAvatar } from '../components/common/UserAvatar';
import {
  User,
  MapPin,
  ShieldCheck,
  Phone,
  Mail,
  Edit2,
  Save,
  Plus,
  Building,
  Sprout,
} from 'lucide-react';
import { Address } from '../types';

export const ProfilePage: React.FC = () => {
  const { user, currentRole, updateProfile } = useAuthStore();
  const { addToast } = useToastStore();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    phone: user.phone,
    email: user.email,
    village: user.village,
    state: user.state,
    kisanId: user.kisanId || '',
    farmSizeAcres: user.farmSizeAcres || 5,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
    addToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your personal information has been saved.',
    });
  };

  return (
    <div className="space-y-8 pb-20 max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-ink dark:text-dark-text">
          My Kisan Profile & Settings
        </h1>
        <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
          Manage your contact credentials, farm address book & role authorizations
        </p>
      </div>

      {/* Main Profile Info Card */}
      <Card className="p-6 sm:p-8 space-y-6 shadow-soft-md">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 pb-6 border-b border-mist dark:border-dark-border">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <UserAvatar name={user.name} role={currentRole} size="xl" />
            <div className="space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h2 className="font-heading font-extrabold text-xl text-ink dark:text-dark-text">
                  {user.name}
                </h2>
                <Badge variant="harvest">
                  {currentRole.toUpperCase()}
                </Badge>
              </div>
              <p className="text-xs text-ink-muted dark:text-dark-textMuted flex items-center justify-center sm:justify-start gap-1">
                <MapPin className="w-3.5 h-3.5 text-harvest" /> {user.village}, {user.state}
              </p>
              {user.kisanId && (
                <p className="text-xs text-forest dark:text-leaf font-semibold">
                  Kisan Aadhaar ID: {user.kisanId}
                </p>
              )}
            </div>
          </div>

          <Button
            variant={isEditing ? 'harvest' : 'outline'}
            size="sm"
            leftIcon={isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Cancel Editing' : 'Edit Profile'}
          </Button>
        </div>

        {/* Profile Details Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold uppercase text-ink-muted mb-1">Full Name</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 disabled:opacity-75"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-ink-muted mb-1">Phone Number</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 disabled:opacity-75"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-ink-muted mb-1">Email Address</label>
              <input
                type="email"
                disabled={!isEditing}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 disabled:opacity-75"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-ink-muted mb-1">Village & District</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 disabled:opacity-75"
              />
            </div>
          </div>

          {isEditing && (
            <div className="flex justify-end pt-3">
              <Button variant="harvest" size="md" type="submit">
                Save Changes
              </Button>
            </div>
          )}
        </form>
      </Card>

      {/* Address Book */}
      <Card className="p-6 space-y-4 shadow-soft-md">
        <div className="flex items-center justify-between pb-3 border-b border-mist dark:border-dark-border">
          <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text flex items-center gap-2">
            <MapPin className="w-5 h-5 text-forest dark:text-leaf" /> Saved Farm & Delivery Addresses
          </h3>
        </div>

        <div className="space-y-3">
          {user.savedAddresses.map((addr) => (
            <div key={addr.id} className="p-4 rounded-xl bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border flex items-start justify-between gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-ink dark:text-dark-text">{addr.fullName}</span>
                  {addr.isDefault && <Badge variant="forest" size="sm">Primary Address</Badge>}
                </div>
                <p className="text-ink-muted dark:text-dark-textMuted">{addr.street}, {addr.villageOrCity}, {addr.district}, {addr.state} - {addr.pincode}</p>
                <p className="text-ink-light">Phone: {addr.phone}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

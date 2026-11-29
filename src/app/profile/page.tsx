'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Edit2, Camera, Settings, LogOut, Award, Calendar, Clock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = React.useState('profile');
  const [isEditing, setIsEditing] = React.useState(false);
  
  const [profileData, setProfileData] = React.useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    bio: 'Yoga enthusiast practicing for 3 years. Love Vinyasa and meditation.',
    level: 'Intermediate',
    joinDate: 'January 2024'
  });

  const stats = [
    { label: 'Classes Attended', value: '47', icon: Calendar },
    { label: 'Total Hours', value: '62', icon: Clock },
    { label: 'Achievements', value: '12', icon: Award },
    { label: 'Current Streak', value: '15 days', icon: Calendar },
  ];

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'preferences', label: 'Preferences' },
    { id: 'security', label: 'Security' },
    { id: 'billing', label: 'Billing' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">My Profile</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your account settings and preferences</p>
        </motion.div>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative">
                <Avatar size="xl" fallback="JD" />
                <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full hover:bg-purple-600 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{profileData.name}</h2>
                  <Badge variant="primary">{profileData.level}</Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{profileData.bio}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {profileData.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    {profileData.phone}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {profileData.location}
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                icon={<Edit2 className="w-4 h-4" />}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="p-4 text-center">
              <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
            </Card>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6">
            <Tabs 
              tabs={[
                { id: 'profile', label: 'Profile', content: (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Full Name"
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                        disabled={!isEditing}
                      />
                      <Input
                        label="Email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        disabled={!isEditing}
                      />
                      <Input
                        label="Phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        disabled={!isEditing}
                      />
                      <Input
                        label="Location"
                        value={profileData.location}
                        onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Bio</label>
                      <textarea
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={4}
                        value={profileData.bio}
                        onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    {isEditing && (
                      <div className="flex gap-3">
                        <Button variant="primary">Save Changes</Button>
                        <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                      </div>
                    )}
                  </div>
                ) },
                { id: 'preferences', label: 'Preferences', content: (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Notifications</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between">
                          <span>Email notifications</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </label>
                        <label className="flex items-center justify-between">
                          <span>SMS reminders</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </label>
                        <label className="flex items-center justify-between">
                          <span>Push notifications</span>
                          <input type="checkbox" className="rounded" />
                        </label>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Privacy</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between">
                          <span>Show profile publicly</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </label>
                        <label className="flex items-center justify-between">
                          <span>Show activity in community</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </label>
                      </div>
                    </div>
                  </div>
                ) },
                { id: 'security', label: 'Security', content: (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Change Password</h3>
                      <div className="space-y-4 max-w-md">
                        <Input label="Current Password" type="password" />
                        <Input label="New Password" type="password" />
                        <Input label="Confirm New Password" type="password" />
                        <Button variant="primary">Update Password</Button>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                      <h3 className="text-lg font-semibold mb-4 text-red-600">Danger Zone</h3>
                      <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50">
                        <LogOut className="w-4 h-4 mr-2" />
                        Delete Account
                      </Button>
                    </div>
                  </div>
                ) },
                { id: 'billing', label: 'Billing', content: (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Subscription</h3>
                      <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">Premium Plan</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Unlimited classes & features</p>
                          </div>
                          <Badge variant="primary">Active</Badge>
                        </div>
                      </Card>
                    </div>
                    <Button variant="outline">Manage Subscription</Button>
                  </div>
                ) },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

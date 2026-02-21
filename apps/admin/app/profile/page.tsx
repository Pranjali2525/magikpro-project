"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Layout from "@/layouts/Layout";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import { 
  User, 
  Mail, 
  Shield, 
  Key, 
  Calendar,
  Edit2,
  Save,
  Camera,
  Bell,
  Lock,
  Globe,
  Phone,
  MapPin,
  Briefcase,
  Clock,
  CheckCircle,
  XCircle,
  ChevronRight,
  Moon,
  Sun,
  Smartphone,
  Laptop
} from "lucide-react";

function ProfileContent() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);

  // Mock data for demonstration
  const profileData = {
    joinDate: "January 15, 2024",
    lastActive: "2 minutes ago",
    phone: "+1 (555) 123-4567",
    location: "New York, USA",
    department: "Administration",
    timezone: "EST (UTC-5)",
    twoFactorEnabled: true,
    emailVerified: true,
    phoneVerified: false,
    recentActivity: [
      { action: "Profile updated", time: "2 hours ago", status: "success" },
      { action: "Password changed", time: "3 days ago", status: "success" },
      { action: "Login from new device", time: "1 week ago", status: "warning" },
      { action: "Security settings updated", time: "2 weeks ago", status: "success" },
    ],
    devices: [
      { name: "MacBook Pro", type: "laptop", location: "New York, USA", lastActive: "Now", icon: Laptop },
      { name: "iPhone 15", type: "mobile", location: "New York, USA", lastActive: "2 hours ago", icon: Smartphone },
    ]
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "activity", label: "Activity", icon: Clock },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-500 mt-1">Manage your account settings and preferences</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
              <div className="text-center">
                {/* Avatar with Upload */}
                <div className="relative inline-block">
                  <div className="w-24 h-24 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold mx-auto shadow-lg shadow-blue-200">
                    {user?.name ? getInitials(user.name) : "AD"}
                  </div>
                  <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <Camera className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                
                <h2 className="text-xl font-bold text-gray-800 mt-4">{user?.name}</h2>
                <p className="text-sm text-gray-500">{user?.email}</p>
                
                <div className="flex items-center justify-center gap-2 mt-3">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                    {user?.role || "Administrator"}
                  </span>
                  <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Active
                  </span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-800">142</p>
                  <p className="text-xs text-gray-500">Days Active</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-800">12</p>
                  <p className="text-xs text-gray-500">Projects</p>
                </div>
              </div>
            </div>

            {/* Tabs Navigation - Mobile/Tablet */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2 lg:hidden">
              <div className="flex gap-1 overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                        activeTab === tab.id
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Desktop Tabs */}
            <div className="hidden lg:flex bg-white rounded-2xl shadow-sm border border-gray-100 p-1 mb-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-blue-50 text-blue-700 shadow-sm"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Panels */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Profile Tab */}
              {activeTab === "profile" && (
                <div>
                  {/* Header with Edit Button */}
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      {isEditing ? (
                        <>
                          <Save className="w-4 h-4" />
                          Save Changes
                        </>
                      ) : (
                        <>
                          <Edit2 className="w-4 h-4" />
                          Edit Profile
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            Full Name
                          </div>
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            defaultValue={user?.name}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                          />
                        ) : (
                          <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">
                            {user?.name}
                          </div>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            Email Address
                          </div>
                        </label>
                        <div className="flex items-center gap-2">
                          {isEditing ? (
                            <input
                              type="email"
                              defaultValue={user?.email}
                              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                            />
                          ) : (
                            <div className="flex-1 px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">
                              {user?.email}
                            </div>
                          )}
                          {profileData.emailVerified && (
                            <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              Verified
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            Phone Number
                          </div>
                        </label>
                        <div className="flex items-center gap-2">
                          {isEditing ? (
                            <input
                              type="tel"
                              defaultValue={profileData.phone}
                              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                            />
                          ) : (
                            <div className="flex-1 px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">
                              {profileData.phone}
                            </div>
                          )}
                          {!profileData.phoneVerified && (
                            <button className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full hover:bg-blue-100 transition-colors">
                              Verify
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Location */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            Location
                          </div>
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            defaultValue={profileData.location}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                          />
                        ) : (
                          <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">
                            {profileData.location}
                          </div>
                        )}
                      </div>

                      {/* Department */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-gray-400" />
                            Department
                          </div>
                        </label>
                        <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">
                          {profileData.department}
                        </div>
                      </div>

                      {/* Timezone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-gray-400" />
                            Timezone
                          </div>
                        </label>
                        <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">
                          {profileData.timezone}
                        </div>
                      </div>
                    </div>

                    {/* Account Info */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <h4 className="text-sm font-medium text-gray-700 mb-4">Account Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                            <Calendar className="w-4 h-4" />
                            Join Date
                          </div>
                          <p className="font-medium text-gray-800">{profileData.joinDate}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                            <Clock className="w-4 h-4" />
                            Last Active
                          </div>
                          <p className="font-medium text-gray-800">{profileData.lastActive}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                            <Key className="w-4 h-4" />
                            User ID
                          </div>
                          <p className="font-medium text-gray-800 text-sm truncate">{user?.id}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === "security" && (
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">Security Settings</h3>
                  
                  <div className="space-y-6">
                    {/* Two Factor Authentication */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Shield className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800">Two-Factor Authentication</h4>
                          <p className="text-sm text-gray-500 mt-1">Add an extra layer of security to your account</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          profileData.twoFactorEnabled 
                            ? "bg-green-50 text-green-700" 
                            : "bg-gray-200 text-gray-600"
                        }`}>
                          {profileData.twoFactorEnabled ? "Enabled" : "Disabled"}
                        </span>
                        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                          Configure
                        </button>
                      </div>
                    </div>

                    {/* Password Change */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Lock className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800">Password</h4>
                          <p className="text-sm text-gray-500 mt-1">Last changed 3 days ago</p>
                        </div>
                      </div>
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Change
                      </button>
                    </div>

                    {/* Active Sessions */}
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h4 className="font-medium text-gray-800 mb-4">Active Sessions</h4>
                      <div className="space-y-3">
                        {profileData.devices.map((device, index) => {
                          const Icon = device.icon;
                          return (
                            <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                                  <Icon className="w-4 h-4 text-gray-600" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-800">{device.name}</p>
                                  <p className="text-xs text-gray-500">{device.location}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">{device.lastActive}</span>
                                {device.lastActive === "Now" && (
                                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Activity Tab */}
              {activeTab === "activity" && (
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">Recent Activity</h3>
                  
                  <div className="space-y-4">
                    {profileData.recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            activity.status === "success" ? "bg-green-500" : "bg-yellow-500"
                          }`}></div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    ))}
                  </div>

                  <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                    View all activity
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}
"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Layout from "@/layouts/Layout";
import { useAuth } from "../contexts/AuthContext";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Laptop,
  LogOut,
  Sparkles,
  Upload,
  Megaphone,
  AlertCircle
} from "lucide-react";

const ProfileField = ({ label, icon: Icon, value, isEditing, type = "text", verification, onChange, name, error }: any) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-slate-400" />
          {label}
        </div>
      </label>
      <AnimatePresence mode="wait">
        {isEditing ? (
          <motion.div key="input" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}>
            <input
              type={type}
              value={value}
              onChange={onChange}
              name={name}
              className={`w-full px-4 py-3 bg-white border ${error ? 'border-red-400' : 'border-slate-300'} rounded-xl focus:outline-none focus:ring-2 ${error ? 'focus:ring-red-500/50 focus:border-red-500' : 'focus:ring-blue-500/50 focus:border-blue-500'} transition-all font-medium text-slate-800`}
            />
            {error && <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{error}</p>}
          </motion.div>
        ) : (
          <motion.div key="text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
            <div className="flex-1 px-4 py-3 bg-slate-50/70 border border-transparent rounded-xl text-slate-700 font-medium">
              {value}
            </div>
            {verification && (
              verification.verified ? (
                <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Verified
                </span>
              ) : (
                <button className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full hover:bg-blue-100 transition-colors">
                  Verify
                </button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function ProfileContent() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: false,
    security: true,
    marketing: false,
  });

  const [errors, setErrors] = useState({
    email: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "+1 (555) 123-4567",
    location: "New York, USA",
    department: "Administration",
    timezone: "EST (UTC-5)",
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || "",
        email: user.email || ""
      }));
    }
  }, [user]);

  // Mock data for demonstration
  const profileData = {
    joinDate: "January 15, 2024",
    lastActive: "2 minutes ago",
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

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const validateEmail = (email: string) => {
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email format.";
    }
    return "";
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'email') {
      setErrors(prev => ({ ...prev, email: validateEmail(value) }));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleAvatarUpload = async () => {
    if (!avatarFile) return;
    
    // This is where you would implement the actual file upload logic.
    // For example, using a service: `await userService.uploadAvatar(avatarFile);`
    // On success, you would typically refresh the user data in the AuthContext.
    console.log("Uploading avatar:", avatarFile.name);

    alert("Avatar uploaded successfully! (This is a mock action)");
    setAvatarFile(null);
    setAvatarPreview(null);
  };

  return (
    <Layout>
      <div className="-m-6 w-[calc(100%+3rem)] min-h-[calc(100vh-5rem)]">
        {/* Hero Banner */}
        <div className="relative h-72 w-full overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-violet-600 via-indigo-600 to-blue-600"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="absolute inset-0 bg-black/5"></div>
          
          {/* Decorative shapes */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" 
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute -bottom-10 left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl" 
          />
        </div>

        <div className="max-w-400 mx-auto px-6 sm:px-8 -mt-32 relative z-10 pb-12">
          {/* Profile Header Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/95 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-end gap-6 relative overflow-hidden backdrop-blur-xl supports-[backdrop-filter:blur(20px)]:bg-white/80"
          >
            {/* Avatar */}
            <div className="relative group shrink-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-white p-2 shadow-2xl ring-1 ring-slate-100 rotate-2 group-hover:rotate-0 transition-transform duration-300 ease-out">
                <div 
                  className="w-full h-full rounded-2xl bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center text-4xl sm:text-5xl font-bold text-slate-400 overflow-hidden relative cursor-pointer"
                  onClick={handleAvatarClick}
                >
                  {avatarPreview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatarPreview} alt="Avatar preview" className="w-full h-full object-cover" />
                  ) : (user as any)?.avatar && user ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={(user as any).avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    user?.name ? getInitials(user.name) : "AD"
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer backdrop-blur-xs">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/gif"
                  />
                </div>
              </div>
              {avatarFile && (
                <button 
                  onClick={handleAvatarUpload}
                  className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full shadow-lg border-4 border-white flex items-center justify-center hover:scale-110 transition-transform"
                  title="Upload new avatar"
                >
                  <Upload className="w-5 h-5 text-white" />
                </button>
              )}
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 border-[6px] border-white rounded-full"></div>
            </div>

            {/* Info */}
            <div className="flex-1 w-full md:w-auto pb-2">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">{formData.name || user?.name}</h1>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-slate-500 font-medium">
                    <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full text-sm">
                      <Briefcase className="w-3.5 h-3.5" />
                      {user?.role || "Administrator"}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {formData.location}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                      Active Now
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => logout && logout()}
                    className="px-5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 font-semibold rounded-xl transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                  <button 
                    onClick={() => {
                      setActiveTab("profile");
                      setIsEditing(true);
                    }}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all flex items-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                </div>
              </div>
              
              {/* Stats Mini Grid */}
              <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Joined</p>
                    <p className="text-sm font-bold text-slate-800">{profileData.joinDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Security</p>
                    <p className="text-sm font-bold text-slate-800">{profileData.twoFactorEnabled ? "2FA Enabled" : "Standard"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Status</p>
                    <p className="text-sm font-bold text-slate-800">Pro Account</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Navigation Sidebar */}
            <div className="lg:col-span-3 space-y-6">
              {/* Navigation Menu */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2">
                <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible no-scrollbar">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap w-full text-left ${
                        activeTab === tab.id
                            ? "bg-blue-50 text-blue-700 shadow-sm"
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                        {tab.label}
                        {activeTab === tab.id && (
                          <motion.div layoutId="active-indicator" className="ml-auto">
                            <ChevronRight className="w-4 h-4 opacity-50 hidden lg:block" />
                          </motion.div>
                        )}
                    </button>
                  );
                })}
                </nav>
              </div>

              {/* Completion Card */}
              <div className="bg-linear-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden hidden lg:block group">
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                
                <div className="relative z-10">
                  <h3 className="font-bold text-lg mb-2">Profile Completion</h3>
                  <div className="flex items-end gap-2 mb-3">
                    <span className="text-4xl font-bold">85%</span>
                    <span className="text-indigo-100 mb-1.5 text-sm">Complete</span>
                  </div>
                  
                  <div className="w-full bg-black/20 h-2.5 rounded-full mb-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "85%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="bg-white h-full rounded-full"
                    />
                  </div>
                  
                  <p className="text-xs text-indigo-100 leading-relaxed">Add your phone number verification to reach 90% completion.</p>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                {activeTab === "profile" && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
                  >
                  {/* Header with Edit Button */}
                    <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">Personal Information</h3>
                        <p className="text-sm text-slate-500">Manage your personal details and contact info</p>
                      </div>
                    <button
                      onClick={() => {
                        if (isEditing) {
                          const emailError = validateEmail(formData.email);
                          if (emailError) {
                            setErrors({ email: emailError });
                            return;
                          }
                          // Handle save logic here
                        }
                        setIsEditing(!isEditing);
                      }}
                        className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                          isEditing 
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100" 
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                    >
                      {isEditing ? (
                        <>
                          <Save className="w-4 h-4" />
                          <span>Save Changes</span>
                        </>
                      ) : (
                        <>
                          <Edit2 className="w-4 h-4" />
                          <span>Edit Profile</span>
                        </>
                      )}
                    </button>
                  </div>

                    <div className="p-6 sm:p-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <ProfileField label="Full Name" icon={User} value={formData.name} isEditing={isEditing} onChange={handleInputChange} name="name" />
                        <ProfileField label="Email Address" icon={Mail} value={formData.email} isEditing={isEditing} type="email" verification={{ verified: profileData.emailVerified }} onChange={handleInputChange} name="email" error={isEditing ? errors.email : ''} />
                        <ProfileField label="Phone Number" icon={Phone} value={formData.phone} isEditing={isEditing} type="tel" verification={{ verified: profileData.phoneVerified }} onChange={handleInputChange} name="phone" />
                        <ProfileField label="Location" icon={MapPin} value={formData.location} isEditing={isEditing} onChange={handleInputChange} name="location" />
                        <ProfileField label="Department" icon={Briefcase} value={formData.department} isEditing={isEditing} onChange={handleInputChange} name="department" />
                        <ProfileField label="Timezone" icon={Globe} value={formData.timezone} isEditing={isEditing} onChange={handleInputChange} name="timezone" />
                    </div>

                    {/* Account Info */}
                      <div className="mt-10 pt-8 border-t border-slate-100">
                        <h4 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider">Account Metadata</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col items-center text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                              <Calendar className="w-6 h-6" />
                            </div>
                            <p className="text-xs text-slate-500 font-semibold mb-1">Join Date</p>
                            <p className="font-bold text-slate-800">{profileData.joinDate}</p>
                          </div>
                          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col items-center text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                              <Clock className="w-6 h-6" />
                            </div>
                            <p className="text-xs text-slate-500 font-semibold mb-1">Last Active</p>
                            <p className="font-bold text-slate-800">{profileData.lastActive}</p>
                          </div>
                          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col items-center text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                              <Key className="w-6 h-6" />
                            </div>
                            <p className="text-xs text-slate-500 font-semibold mb-1">User ID</p>
                            <p className="font-bold text-slate-800 text-sm truncate max-w-full px-2">{user?.id}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                </motion.div>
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

              {/* Notifications Tab */}
{activeTab === "notifications" && (
  <div className="p-6">
    <h3 className="text-lg font-semibold text-gray-800 mb-6">
      Notification Preferences
    </h3>

    <div className="space-y-4">
      {[
        {
          title: "Email Notifications",
          desc: "Receive updates via email",
          enabled: true,
        },
        {
          title: "Push Notifications",
          desc: "Browser & mobile alerts",
          enabled: false,
        },
        {
          title: "Security Alerts",
          desc: "Important login & security activity",
          enabled: true,
        },
      ].map((item, i) => (
        <div
          key={i}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
        >
          <div>
            <p className="font-medium text-gray-800">{item.title}</p>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>

          <button
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              item.enabled
                ? "bg-green-50 text-green-700"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {item.enabled ? "Enabled" : "Disabled"}
          </button>
        </div>
      ))}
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
              </AnimatePresence>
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
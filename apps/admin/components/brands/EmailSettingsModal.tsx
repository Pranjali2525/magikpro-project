"use client";

import { useState, useEffect } from "react";
import { Brand } from "@/types/brand.types";
import { emailSettingsService } from "@/services/emailSettings.service";
import { Mail, Save, X, Eye, EyeOff, Check, AlertCircle } from "lucide-react";

interface EmailSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: Brand | null;
}

export default function EmailSettingsModal({ isOpen, onClose, brand }: EmailSettingsModalProps) {
  const [loading, setLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [testEmail, setTestEmail] = useState("");
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [formData, setFormData] = useState({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    user: "",
    password: "",
    fromName: "",
    fromEmail: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch existing settings when modal opens
  useEffect(() => {
    if (isOpen && brand) {
      fetchSettings();
    }
  }, [isOpen, brand]);

  const fetchSettings = async () => {
    if (!brand) return;
    
    setLoading(true);
    try {
      const response = await emailSettingsService.getEmailSettings(brand._id);
      if (response.status === 'success' && response.data?.emailConfig) {
        setFormData({
          host: response.data.emailConfig.host || "smtp.gmail.com",
          port: response.data.emailConfig.port || 587,
          secure: response.data.emailConfig.secure || false,
          user: response.data.emailConfig.user || "",
          password: response.data.emailConfig.password || "",
          fromName: response.data.emailConfig.fromName || brand.name,
          fromEmail: response.data.emailConfig.fromEmail || brand.email || ""
        });
      } else {
        // Set defaults
        setFormData({
          host: "smtp.gmail.com",
          port: 587,
          secure: false,
          user: brand.email || "",
          password: "",
          fromName: brand.name,
          fromEmail: brand.email || ""
        });
      }
    } catch (error) {
      console.error("Error fetching email settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.host.trim()) newErrors.host = "Host is required";
    if (!formData.port) newErrors.port = "Port is required";
    if (!formData.user.trim()) newErrors.user = "Username/Email is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    if (!formData.fromName.trim()) newErrors.fromName = "From Name is required";
    if (!formData.fromEmail.trim()) {
      newErrors.fromEmail = "From Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.fromEmail)) {
      newErrors.fromEmail = "Invalid email format";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm() || !brand) return;

    setLoading(true);
    setSaveSuccess(false);
    try {
      const response = await emailSettingsService.updateEmailConfig(brand._id, formData);
      if (response.status === 'success') {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(response.message || "Failed to save email settings");
      }
    } catch (error) {
      console.error("Error saving email settings:", error);
      alert("Error saving email settings");
    } finally {
      setLoading(false);
    }
  };

  const handleTest = async () => {
    if (!testEmail) {
      alert("Please enter a test email address");
      return;
    }
    if (!brand) return;

    setTestLoading(true);
    setTestResult(null);
    try {
      const response = await emailSettingsService.testEmailConfig(brand._id, testEmail,brand.slug);
      setTestResult({
        success: response.status === 'success',
        message: response.message || (response.status === 'success' ? "Test email sent successfully!" : "Failed to send test email")
      });
    } catch (error) {
      setTestResult({
        success: false,
        message: "Error sending test email"
      });
    } finally {
      setTestLoading(false);
    }
  };

  if (!isOpen || !brand) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-3">
              <Mail className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-800">
                Email Settings - {brand.name}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                Configure email settings for this brand. These settings will be used for all automated emails 
                (welcome emails, order confirmations, password resets, etc.)
              </p>
            </div>

            {/* Save Success Message */}
            {saveSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-sm text-green-700">Email settings saved successfully!</span>
              </div>
            )}

            {/* Form */}
            <div className="space-y-4">
              {/* SMTP Host */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  SMTP Host <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.host}
                  onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.host ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="smtp.gmail.com"
                />
                {errors.host && <p className="text-red-500 text-xs mt-1">{errors.host}</p>}
              </div>

              {/* Port and Secure */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Port <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.port}
                    onChange={(e) => setFormData({ ...formData, port: parseInt(e.target.value) || 587 })}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.port ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="587"
                  />
                  {errors.port && <p className="text-red-500 text-xs mt-1">{errors.port}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Security
                  </label>
                  <div className="flex items-center h-10">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.secure}
                        onChange={(e) => setFormData({ ...formData, secure: e.target.checked })}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Use SSL/TLS</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Username/Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username/Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.user}
                  onChange={(e) => setFormData({ ...formData, user: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.user ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="your-email@gmail.com"
                />
                {errors.user && <p className="text-red-500 text-xs mt-1">{errors.user}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  App Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10 ${
                      errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="App password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                <p className="text-xs text-gray-500 mt-1">
                  For Gmail, use an <a href="https://myaccount.google.com/apppasswords?rapt=AEjHL4MdYXv8h1OukRPbBvax1Tz8r4BX4szmuhJ4onzSEJKdWvwW8JzQBomws__6ChZa2xKOS98Jzh9Ag0UuPmlgOiYmqY8BO69q-eu-RPLWQjMrsdjTgys" target="_blank" className="text-blue-600 hover:underline">App Password</a>
                </p>
              </div>

              {/* From Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fromName}
                  onChange={(e) => setFormData({ ...formData, fromName: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.fromName ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder={brand.name}
                />
                {errors.fromName && <p className="text-red-500 text-xs mt-1">{errors.fromName}</p>}
              </div>

              {/* From Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.fromEmail}
                  onChange={(e) => setFormData({ ...formData, fromEmail: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.fromEmail ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder={brand.email || "noreply@brand.com"}
                />
                {errors.fromEmail && <p className="text-red-500 text-xs mt-1">{errors.fromEmail}</p>}
              </div>
            </div>

            {/* Test Email Section */}
            {/* <div className="border-t pt-4"> */}
              {/* <h3 className="text-sm font-medium text-gray-700 mb-3">Test Configuration</h3> */}
              {/* <div className="flex space-x-2">
                <input
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="Enter email to send test"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleTest}
                  disabled={testLoading}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
                >
                  {testLoading ? "Sending..." : "Send Test"}
                </button>
              </div> */}

              {/* Test Result */}
              {/* {testResult && (
                <div className={`mt-3 p-3 rounded-lg flex items-start space-x-2 ${
                  testResult.success ? "bg-green-50" : "bg-red-50"
                }`}>
                  {testResult.success ? (
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <span className={`text-sm ${testResult.success ? "text-green-700" : "text-red-700"}`}>
                    {testResult.message}
                  </span>
                </div>
              )} */}
            {/* </div> */}
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-3 p-4 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              <Save size={18} />
              <span>{loading ? "Saving..." : "Save Settings"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
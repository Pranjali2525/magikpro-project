"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Brand } from "@/types/brand.types";
import { emailSettingsService } from "@/services/emailSettings.service";
import { 
  Mail, 
  Save, 
  X, 
  Eye, 
  EyeOff, 
  Check, 
  AlertCircle, 
  Server, 
  Key, 
  User, 
  Loader2 } from "lucide-react";

interface EmailSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: Brand | null;
}

const formVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.07 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
};

function EmailPreview({ brand, formData }: { brand: Brand, formData: any }) {
  const brandColor = brand.primaryColor || '#4f46e5';

  return (
    <div 
      className="hidden md:flex flex-col bg-slate-100 p-8 relative overflow-hidden h-full justify-center items-center rounded-l-2xl"
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Email Header */}
        <div className="p-6 border-b border-slate-100" style={{ borderTop: `4px solid ${brandColor}` }}>
          <div className="flex items-center gap-4">
            {brand.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={brand.logo} alt={brand.name} className="w-12 h-12 object-contain" />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-slate-200 flex items-center justify-center text-slate-400">
                <Mail size={24} />
              </div>
            )}
            <div>
              <h3 className="font-bold text-slate-800">{brand.name}</h3>
              <p className="text-xs text-slate-500">Automated Email Preview</p>
            </div>
          </div>
        </div>

        {/* Email Body */}
        <div className="p-6 text-sm text-slate-600 space-y-4">
          <div className="space-y-1">
            <p className="font-semibold text-slate-800">Welcome to {brand.name}!</p>
            <p>This is a preview of how emails sent from your brand will appear to customers.</p>
          </div>
          <div className="text-xs bg-slate-50 p-3 rounded-lg border border-slate-100">
            <p><span className="font-semibold text-slate-500">From:</span> {formData.fromName || 'Your Brand'} &lt;{formData.fromEmail || 'email@example.com'}&gt;</p>
            <p><span className="font-semibold text-slate-500">To:</span> customer@example.com</p>
          </div>
          <p>The content of the email (e.g., order confirmation, password reset link) will be inserted here.</p>
          <div className="text-center pt-4">
            <span 
              className="px-5 py-2.5 rounded-lg text-white text-sm font-semibold"
              style={{ backgroundColor: brandColor }}
            >
              Example Button
            </span>
          </div>
        </div>

        {/* Email Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

function FormInput({ label, icon, error, type = "text", ...props }: any) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordField = type === "password";

  return (
    <motion.div variants={itemVariants}>
      <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
        <input
          {...props}
          type={isPasswordField && !isPasswordVisible ? "password" : "text"}
          className={`w-full py-2.5 border-b-2 bg-transparent transition-colors duration-300
            ${icon ? 'pl-8' : 'pl-1'} 
            ${error 
              ? 'border-red-400 focus:border-red-600' 
              : 'border-slate-200 focus:border-indigo-500'}
            focus:outline-none`}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
          >
            {isPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </motion.div>
  );
}

export default function EmailSettingsModal({ isOpen, onClose, brand }: EmailSettingsModalProps) {
  const [loading, setLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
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

  return (
    <AnimatePresence>
      {isOpen && brand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-4xl bg-slate-50 rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-3 max-h-[90vh] z-10"
          >
            {/* Left Pane: Preview */}
            <EmailPreview brand={brand} formData={formData} />

            {/* Right Pane: Form */}
            <div className="md:col-span-2 flex flex-col bg-white rounded-r-2xl">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      Email Settings for {brand.name}
                    </h2>
                    <p className="text-xs text-slate-500">Configure your brand's SMTP server</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Form */}
              <motion.form 
                className="flex-1 p-8 space-y-8 overflow-y-auto"
                variants={formVariants}
                initial="hidden"
                animate="visible"
              >
                {/* SMTP Server */}
                <div className="space-y-5">
                  <motion.h3 variants={itemVariants} className="text-xs font-bold text-slate-400 uppercase tracking-wider">SMTP Server Configuration</motion.h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <FormInput label="SMTP Host *" value={formData.host} onChange={(e: any) => setFormData({ ...formData, host: e.target.value })} placeholder="smtp.gmail.com" error={errors.host} icon={<Server size={16} />} />
                    <FormInput label="Port *" type="number" value={formData.port} onChange={(e: any) => setFormData({ ...formData, port: parseInt(e.target.value) || 587 })} placeholder="587" error={errors.port} />
                  </div>
                  <FormInput label="Username/Email *" type="email" value={formData.user} onChange={(e: any) => setFormData({ ...formData, user: e.target.value })} placeholder="your-email@example.com" error={errors.user} icon={<Mail size={16} />} />
                  <FormInput label="App Password *" type="password" value={formData.password} onChange={(e: any) => setFormData({ ...formData, password: e.target.value })} placeholder="••••••••••••••••" error={errors.password} icon={<Key size={16} />} />
                  <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
                    <input type="checkbox" id="secure-checkbox" checked={formData.secure} onChange={(e) => setFormData({ ...formData, secure: e.target.checked })} className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                    <label htmlFor="secure-checkbox" className="text-sm font-medium text-slate-700">Use SSL/TLS Security</label>
                  </motion.div>
                </div>

                {/* Sender Identity */}
                <div className="space-y-5">
                  <motion.h3 variants={itemVariants} className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sender Identity</motion.h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <FormInput label="From Name *" value={formData.fromName} onChange={(e: any) => setFormData({ ...formData, fromName: e.target.value })} placeholder={brand.name} error={errors.fromName} icon={<User size={16} />} />
                    <FormInput label="From Email *" type="email" value={formData.fromEmail} onChange={(e: any) => setFormData({ ...formData, fromEmail: e.target.value })} placeholder={brand.email || 'noreply@brand.com'} error={errors.fromEmail} icon={<Mail size={16} />} />
                  </div>
                </div>

                {/* Test Section */}
                <div className="space-y-5 pt-4 border-t border-slate-100">
                  <motion.h3 variants={itemVariants} className="text-xs font-bold text-slate-400 uppercase tracking-wider">Test Configuration</motion.h3>
                  <motion.div variants={itemVariants} className="flex items-end gap-3">
                    <div className="flex-1">
                      <FormInput label="Send test to" type="email" value={testEmail} onChange={(e: any) => setTestEmail(e.target.value)} placeholder="recipient@example.com" />
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleTest}
                      disabled={testLoading}
                      whileHover={{ scale: testLoading ? 1 : 1.03 }}
                      whileTap={{ scale: testLoading ? 1 : 0.98 }}
                      className="flex items-center gap-2 px-4 h-[42px] bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-all disabled:opacity-70 text-sm font-semibold"
                    >
                      {testLoading ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
                      <span>Send Test</span>
                    </motion.button>
                  </motion.div>
                  {testResult && (
                    <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}} className={`p-3 rounded-lg flex items-start gap-3 text-sm ${testResult.success ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                      {testResult.success ? <Check size={18} className="shrink-0 mt-0.5" /> : <AlertCircle size={18} className="shrink-0 mt-0.5" />}
                      <span>{testResult.message}</span>
                    </motion.div>
                  )}
                </div>
              </motion.form>

              {/* Footer */}
              <div className="flex justify-end items-center gap-3 p-5 border-t border-slate-100 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 transition-all text-sm font-semibold"
                >
                  Cancel
                </button>
                <motion.button
                  type="button"
                  onClick={handleSave}
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.03 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed text-sm font-semibold shadow-lg shadow-indigo-500/30"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                  <span>{loading ? "Saving..." : "Save Settings"}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
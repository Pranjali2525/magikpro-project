"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence,Variants } from "framer-motion";
import { Brand } from "@/types/brand.types";
import { 
  X, 
  Building2, 
  Globe, 
  Link2, 
  Palette, 
  Mail, 
  Phone, 
  MapPin, 
  Save,
  Loader2
} from "lucide-react";

interface BrandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<boolean>;
  brand?: Brand | null;
  mode: "create" | "edit";
}

const formVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.07 }
  }
};

const itemVariants: Variants= {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
};

function BrandPreview({ formData, mode = "create" }: { formData: any; mode?: "create" | "edit" }) {
  return (
    <motion.div 
      className="hidden md:flex flex-col justify-between p-8 rounded-l-2xl text-white relative overflow-hidden"
      animate={{
        background: `linear-gradient(145deg, ${formData.secondaryColor} 0%, ${formData.primaryColor} 100%)`
      }}
      transition={{ duration: 0.5 }}
    >
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        <h3 className="font-bold text-xl tracking-tight">{mode === "create" ? "New Brand Preview" : "Live Preview"}</h3>
        <p className="text-sm text-white/70 mt-1">Changes will appear here instantly.</p>
      </div>

      <motion.div 
        key={formData.name + formData.logo}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="w-24 h-24 rounded-2xl bg-white/90 backdrop-blur-sm p-2 shadow-2xl mb-4 border border-white/20">
          {formData.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={formData.logo} alt={formData.name} className="w-full h-full object-contain rounded-lg" />
          ) : (
            <div className="w-full h-full flex items-center justify-center rounded-lg bg-white/50">
              <Building2 size={32} className="text-white/50" />
            </div>
          )}
        </div>
        <h2 className="text-2xl font-bold tracking-tight">{formData.name || "Brand Name"}</h2>
        <p className="text-sm text-white/70 font-medium">{formData.domain || "brand.com"}</p>
      </motion.div>

      <div className="relative z-10 text-center text-xs text-white/50">
        <p>&copy; {new Date().getFullYear()} MagikPro</p>
      </div>
    </motion.div>
  );
}

function FormInput({ label, icon, error, ...props }: any) {
  return (
    <motion.div variants={itemVariants}>
      <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
        <input
          {...props}
          className={`w-full py-2.5 border-b-2 bg-transparent transition-colors duration-300
            ${icon ? 'pl-8' : 'pl-1'} 
            ${error 
              ? 'border-red-400 focus:border-red-600' 
              : 'border-slate-200 focus:border-indigo-500'}
            focus:outline-none`}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </motion.div>
  );
}

export default function BrandModal({ isOpen, onClose, onSubmit, brand, mode }: BrandModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    domain: "",
    logo: "",
    primaryColor: "#4f46e5",
    secondaryColor: "#10b981",
    email: "",
    phone: "",
    address: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Populate form when editing
  useEffect(() => {
    if (brand && mode === "edit") {
      setFormData({
        name: brand.name || "",
        slug: brand.slug || "",
        domain: brand.domain || "",
        logo: brand.logo || "",
        primaryColor: brand.primaryColor || "#4f46e5",
        secondaryColor: brand.secondaryColor || "#10b981",
        email: brand.email || "",
        phone: brand.phone || "",
        address: brand.address || ""
      });
    } else {
      // Reset form for create mode
      setFormData({
        name: "",
        slug: "",
        domain: "",
        logo: "",
        primaryColor: "#4f46e5",
        secondaryColor: "#10b981",
        email: "",
        phone: "",
        address: ""
      });
    }
    setErrors({});
  }, [brand, mode, isOpen]);

  // Auto-generate slug from name
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData({
      ...formData,
      name,
      slug: generateSlug(name)
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.slug.trim()) newErrors.slug = "Slug is required";
    if (!formData.domain.trim()) newErrors.domain = "Domain is required";
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    const success = await onSubmit(formData);
    setLoading(false);
    
    if (success) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            <BrandPreview formData={formData} mode={mode} />

            {/* Right Pane: Form */}
            <div className="md:col-span-2 flex flex-col bg-white rounded-r-2xl">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      {mode === "create" ? "Create New Brand" : "Edit Brand"}
                    </h2>
                    <p className="text-xs text-slate-500">Fill in the details to get started.</p>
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
                onSubmit={handleSubmit} 
                className="flex-1 p-8 space-y-8 overflow-y-auto"
                variants={formVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Core Info */}
                <div className="space-y-5">
                  <motion.h3 variants={itemVariants} className="text-xs font-bold text-slate-400 uppercase tracking-wider">Core Information</motion.h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div className="md:col-span-2">
                      <FormInput label="Brand Name *" type="text" value={formData.name} onChange={handleNameChange} placeholder="e.g., MagikPro" error={errors.name} icon={<Building2 size={16} />} />
                    </div>
                    <FormInput label="Slug *" type="text" value={formData.slug} onChange={(e: any) => setFormData({ ...formData, slug: e.target.value })} placeholder="magikpro" error={errors.slug} />
                    <FormInput label="Domain *" type="text" value={formData.domain} onChange={(e: any) => setFormData({ ...formData, domain: e.target.value })} placeholder="magikpro.com" error={errors.domain} icon={<Globe size={16} />} />
                  </div>
                </div>

                {/* Brand Identity */}
                <div className="space-y-5">
                  <motion.h3 variants={itemVariants} className="text-xs font-bold text-slate-400 uppercase tracking-wider">Brand Identity</motion.h3>
                  <FormInput label="Logo URL" type="url" value={formData.logo} onChange={(e: any) => setFormData({ ...formData, logo: e.target.value })} placeholder="https://example.com/logo.png" icon={<Link2 size={16} />} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <motion.div variants={itemVariants}>
                      <ColorInput label="Primary Color" color={formData.primaryColor} setColor={(c) => setFormData({...formData, primaryColor: c})} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <ColorInput label="Secondary Color" color={formData.secondaryColor} setColor={(c) => setFormData({...formData, secondaryColor: c})} />
                    </motion.div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-5">
                  <motion.h3 variants={itemVariants} className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Details</motion.h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <FormInput label="Email" type="email" value={formData.email} onChange={(e: any) => setFormData({ ...formData, email: e.target.value })} placeholder="info@brand.com" error={errors.email} icon={<Mail size={16} />} />
                    <FormInput label="Phone" type="tel" value={formData.phone} onChange={(e: any) => setFormData({ ...formData, phone: e.target.value })} placeholder="+1 234 567 8900" icon={<Phone size={16} />} />
                  </div>
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Address</label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-0 top-3 text-slate-400" />
                      <textarea
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        rows={2}
                        className="w-full pl-8 pr-1 py-2.5 border-b-2 bg-transparent focus:outline-none border-slate-200 focus:border-indigo-500 transition-colors"
                        placeholder="123 Business Street, City, Country"
                      />
                    </div>
                  </motion.div>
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
                  type="submit"
                  onClick={handleSubmit}
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.03 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed text-sm font-semibold shadow-lg shadow-indigo-500/30"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                  <span>{loading ? (mode === "create" ? "Creating..." : "Updating...") : (mode === "create" ? "Create Brand" : "Update Brand")}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ColorInput({ label, color, setColor }: { label: string, color: string, setColor: (c: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
      <div className="relative flex items-center h-11">
        <div 
          className="w-8 h-8 rounded-lg shadow-inner border border-black/10"
          style={{ backgroundColor: color }}
        />
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-full pl-4 pr-10 py-2.5 border-b-2 bg-transparent font-mono text-slate-700 focus:outline-none focus:border-indigo-500 border-slate-200"
          placeholder="#4f46e5"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Palette size={16} className="text-slate-400" />
        </div>
      </div>
    </div>
  );
}
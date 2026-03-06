// components/promos/SiteSettings.tsx
"use client";

import { SiteSettings } from "@/types/promo.types";
import { useState, useEffect } from "react";

interface SiteSettingsProps {
  settings: SiteSettings | null;
  brandId: string;
  onUpdate: (brandId: string, data: Partial<SiteSettings>) => Promise<boolean>;
}

export default function SiteSettingsComponent({ settings, brandId, onUpdate }: SiteSettingsProps) {
  const [formData, setFormData] = useState({
    freeShippingEnabled: false,
    freeShippingMinAmount: 500,
    taxEnabled: true,
    taxRate: 5,
    minOrderAmount: "",
    maxOrderAmount: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (settings) {
      setFormData({
        freeShippingEnabled: settings.freeShippingEnabled,
        freeShippingMinAmount: settings.freeShippingMinAmount,
        taxEnabled: settings.taxEnabled,
        taxRate: settings.taxRate,
        minOrderAmount: settings.minOrderAmount?.toString() || "",
        maxOrderAmount: settings.maxOrderAmount?.toString() || ""
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const success = await onUpdate(brandId, {
      ...formData,
      minOrderAmount: formData.minOrderAmount ? Number(formData.minOrderAmount) : undefined,
      maxOrderAmount: formData.maxOrderAmount ? Number(formData.maxOrderAmount) : undefined
    });

    if (success) {
      setMessage({ type: 'success', text: 'Settings updated successfully!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } else {
      setMessage({ type: 'error', text: 'Failed to update settings' });
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Site Settings</h2>
      
      {message.text && (
        <div className={`mb-4 p-3 rounded-lg ${
          message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
        }`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Free Shipping */}
        <div className="border-b pb-4">
          <h3 className="font-medium mb-3">Free Shipping</h3>
          <div className="flex items-center mb-3">
            <input
              type="checkbox"
              id="freeShippingEnabled"
              checked={formData.freeShippingEnabled}
              onChange={(e) => setFormData({ ...formData, freeShippingEnabled: e.target.checked })}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <label htmlFor="freeShippingEnabled" className="ml-2 text-sm">Enable Free Shipping</label>
          </div>
          
          {formData.freeShippingEnabled && (
            <div>
              <label className="block text-sm font-medium mb-1">Minimum Order Amount (₹)</label>
              <input
                type="number"
                min="0"
                value={formData.freeShippingMinAmount}
                onChange={(e) => setFormData({ ...formData, freeShippingMinAmount: Number(e.target.value) })}
                className="w-full md:w-64 px-3 py-2 border rounded-lg"
              />
            </div>
          )}
        </div>

        {/* Tax Settings */}
        <div className="border-b pb-4">
          <h3 className="font-medium mb-3">Tax Settings</h3>
          <div className="flex items-center mb-3">
            <input
              type="checkbox"
              id="taxEnabled"
              checked={formData.taxEnabled}
              onChange={(e) => setFormData({ ...formData, taxEnabled: e.target.checked })}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <label htmlFor="taxEnabled" className="ml-2 text-sm">Enable Tax</label>
          </div>
          
          {formData.taxEnabled && (
            <div>
              <label className="block text-sm font-medium mb-1">Tax Rate (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={formData.taxRate}
                onChange={(e) => setFormData({ ...formData, taxRate: Number(e.target.value) })}
                className="w-full md:w-64 px-3 py-2 border rounded-lg"
              />
            </div>
          )}
        </div>

        {/* Order Limits */}
        <div className="border-b pb-4">
          <h3 className="font-medium mb-3">Order Limits</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Minimum Order Amount (₹)</label>
              <input
                type="number"
                min="0"
                value={formData.minOrderAmount}
                onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="No minimum"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Maximum Order Amount (₹)</label>
              <input
                type="number"
                min="0"
                value={formData.maxOrderAmount}
                onChange={(e) => setFormData({ ...formData, maxOrderAmount: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="No maximum"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
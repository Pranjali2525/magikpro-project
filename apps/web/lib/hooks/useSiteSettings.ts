'use client';

import { useState, useEffect } from 'react';
import { settingsApi } from '../api/settings';
import { SiteSettings } from '../../types/settings';

export function useSiteSettings(brand: string) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSettings();
  }, [brand]);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await settingsApi.getSettings(brand);

      if (response.success) {
        setSettings(response.settings);
      } else {
        setError('Failed to load site settings');
      }
    } catch (err) {
      setError('Error loading site settings');
      console.error('Error fetching settings:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateShipping = (subtotal: number): number => {
    if (!settings) return 40; // Default shipping
    if (settings.freeShippingEnabled && subtotal >= settings.freeShippingMinAmount) {
      return 0;
    }
    return 40; // Default shipping
  };

  const calculateTax = (subtotal: number): number => {
    if (!settings || !settings.taxEnabled) return 0;
    const tax = subtotal * settings.taxRate / 100;
    return Math.round(tax * 100) / 100;
  };

  const formatCurrency = (amount: number): string => {
    const symbol = settings?.currencySymbol || '₹';
    return `${symbol}${amount}`;
  };

  return {
    settings,
    loading,
    error,
    calculateShipping,
    calculateTax,
    formatCurrency,
    refresh: fetchSettings
  };
}
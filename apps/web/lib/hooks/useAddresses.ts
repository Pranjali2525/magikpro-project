'use client';

import { useState, useEffect, useCallback } from 'react';
import { Address, CreateAddressInput, UpdateAddressInput, AddressFormData } from '../../types/address';
import { addressesApi } from '../../lib/api/addresses';
import { useAuth } from '../../lib/context/AuthContext';

export function useAddresses() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { brand } = useAuth();

  const fetchAddresses = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await addressesApi.getAddresses(brand);
      setAddresses(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load addresses');
    } finally {
      setIsLoading(false);
    }
  }, [brand]);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  const getDefaultAddress = useCallback((): Address | undefined => {
    return addresses.find(addr => addr.isDefault);
  }, [addresses]);

  const createAddress = async (data: AddressFormData): Promise<Address> => {
    try {
      setIsSubmitting(true);
      setError(null);
      const newAddress = await addressesApi.createAddress(data, brand);
      await fetchAddresses(); // Refresh list
      return newAddress;
    } catch (err: any) {
      setError(err.message || 'Failed to create address');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateAddress = async (id: string, data: AddressFormData): Promise<Address> => {
    try {
      setIsSubmitting(true);
      setError(null);
      const updatedAddress = await addressesApi.updateAddress(id, data, brand);
      await fetchAddresses(); // Refresh list
      return updatedAddress;
    } catch (err: any) {
      setError(err.message || 'Failed to update address');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteAddress = async (id: string): Promise<void> => {
    try {
      setIsSubmitting(true);
      setError(null);
      await addressesApi.deleteAddress(id, brand);
      await fetchAddresses(); // Refresh list
    } catch (err: any) {
      setError(err.message || 'Failed to delete address');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const setDefaultAddress = async (id: string): Promise<void> => {
    try {
      setIsSubmitting(true);
      setError(null);
      await addressesApi.setDefaultAddress(id, brand);
      await fetchAddresses(); // Refresh list
    } catch (err: any) {
      setError(err.message || 'Failed to set default address');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    addresses,
    isLoading,
    isSubmitting,
    error,
    getDefaultAddress,
    createAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    refreshAddresses: fetchAddresses,
  };
}
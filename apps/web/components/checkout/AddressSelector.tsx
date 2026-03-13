'use client';

import { Address } from '../../types/address';
import { MapPin, Home, Briefcase, CheckCircle, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface AddressSelectorProps {
  addresses: Address[];
  selectedAddress: Address | null;
  onSelect: (address: Address) => void;
  theme: any;
}

export default function AddressSelector({
  addresses,
  selectedAddress,
  onSelect,
  theme,
}: AddressSelectorProps) {
  const [showAll, setShowAll] = useState(false);
  const isMagikPro = theme.name === 'magikpro';
  const displayAddresses = showAll ? addresses : addresses.slice(0, 2);
  const addAddressHref = {
    pathname: '/addresses',
    query: {
      addNew: '1',
      returnTo: '/checkout',
    },
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'home':
        return <Home size={16} className="text-gray-500" />;
      case 'office':
        return <Briefcase size={16} className="text-gray-500" />;
      default:
        return <MapPin size={16} className="text-gray-500" />;
    }
  };

  if (addresses.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <MapPin size={24} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No addresses saved</h3>
        <p className="text-gray-500 mb-4">
          Please add an address to continue with checkout
        </p>
        <Link
          href={addAddressHref}
          className="inline-flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} />
          <span>Add Address</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Select Delivery Address</h3>
        <Link
          href={addAddressHref}
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1"
        >
          <Plus size={16} />
          <span>Add New</span>
        </Link>
      </div>

      <div className="space-y-3">
        {displayAddresses.map((address) => (
          <button
            key={address.id}
            onClick={() => onSelect(address)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
              selectedAddress?.id === address.id
                ? `border-${isMagikPro ? 'blue' : 'emerald'}-500 bg-${isMagikPro ? 'blue' : 'emerald'}-50`
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="flex items-center space-x-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {getTypeIcon(address.type)}
                    <span className="capitalize">{address.type}</span>
                  </span>
                  {address.isDefault && (
                    <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                      Default
                    </span>
                  )}
                </div>
                <p className="font-medium text-gray-900">{address.name}</p>
                <p className="text-sm text-gray-500">{address.phone}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {address.addressLine1}
                  {address.addressLine2 && `, ${address.addressLine2}`}
                  {address.landmark && `, ${address.landmark}`}
                </p>
                <p className="text-sm text-gray-600">
                  {address.city}, {address.state} - {address.pincode}
                </p>
              </div>
              {selectedAddress?.id === address.id && (
                <CheckCircle
                  size={20}
                  className={isMagikPro ? 'text-blue-600' : 'text-emerald-600'}
                />
              )}
            </div>
          </button>
        ))}
      </div>

      {addresses.length > 2 && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          + {addresses.length - 2} more addresses
        </button>
      )}
    </div>
  );
}
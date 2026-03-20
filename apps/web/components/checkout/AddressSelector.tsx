'use client';

import { Address } from '../../types/address';
import { MapPin, Home, Briefcase, Check, Plus, Star } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

  const primaryColorName = isMagikPro ? 'blue' : 'emerald';
  const primaryText = isMagikPro ? 'text-blue-600' : 'text-emerald-600';
  const selectedBorder = isMagikPro ? 'border-blue-500' : 'border-emerald-500';
  const selectedBg = isMagikPro ? 'bg-blue-50' : 'bg-emerald-50';
  const primaryButtonBg = isMagikPro ? 'bg-blue-600' : 'bg-emerald-600';
  
  const visibleAddresses = showAll ? addresses : addresses.slice(0, 3);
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
        return <Home size={18} />;
      case 'office':
        return <Briefcase size={18} />;
      default:
        return <MapPin size={18} />;
    }
  };

  if (addresses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
        <div className={`w-16 h-16 ${selectedBg} rounded-full flex items-center justify-center mb-4`}>
          <MapPin size={32} className={primaryText} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">No addresses found</h3>
        <p className="text-gray-500 mb-6 text-center max-w-sm">
          Please add a delivery address to proceed with your order.
        </p>
        <Link
          href={addAddressHref}
          className={`inline-flex items-center space-x-2 px-6 py-3 ${primaryButtonBg} text-white rounded-xl hover:opacity-90 transition-all shadow-lg hover:shadow-xl`}
        >
          <Plus size={20} />
          <span>Add New Address</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Delivery Address</h3>
          <p className="text-sm text-gray-500 mt-1">Select where you want your order delivered</p>
        </div>
        <Link
          href={addAddressHref}
          className={`hidden sm:inline-flex items-center space-x-1.5 text-sm font-semibold ${primaryText} hover:opacity-80 transition-opacity bg-white px-3 py-1.5 rounded-lg border border-gray-100 shadow-sm`}
        >
          <Plus size={16} strokeWidth={2.5} />
          <span>Add New</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode='popLayout'>
          {visibleAddresses.map((address) => {
            const isSelected = selectedAddress?.id === address.id;
            return (
              <motion.button
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={address.id}
                onClick={() => onSelect(address)}
                className={`
                  group relative text-left p-5 rounded-2xl border-2 transition-all duration-300 w-full h-full flex flex-col
                  ${isSelected 
                    ? `${selectedBorder} ${selectedBg} shadow-sm` 
                    : 'border-transparent bg-gray-50 hover:bg-white hover:border-gray-200 hover:shadow-md'
                  }
                `}
              >
                {/* Header: Icon, Type, Default Badge */}
                <div className="flex items-start justify-between w-full mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center transition-colors
                      ${isSelected ? 'bg-white' : 'bg-gray-200 group-hover:bg-gray-100'}
                      ${isSelected ? primaryText : 'text-gray-500'}
                    `}>
                      {getTypeIcon(address.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900 capitalize">{address.type}</span>
                        {address.isDefault && (
                          <span className="flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded-md">
                            <Star size={10} className="fill-yellow-700" /> Default
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500 font-medium">{address.name}</span>
                    </div>
                  </div>
                  
                  {/* Radio Indicator */}
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                    ${isSelected 
                      ? `${selectedBorder} ${primaryButtonBg}` 
                      : 'border-gray-300 bg-white group-hover:border-gray-400'
                    }
                  `}>
                    {isSelected && <Check size={14} className="text-white" strokeWidth={3} />}
                  </div>
                </div>

                {/* Address Body */}
                <div className="pl-13 space-y-1 text-sm text-gray-600 leading-relaxed">
                  <p className="line-clamp-2">
                    {address.addressLine1}
                    {address.addressLine2 && `, ${address.addressLine2}`}
                  </p>
                  <p>
                    {address.city}, {address.state} <span className="text-gray-400">|</span> <span className="font-semibold text-gray-800">{address.pincode}</span>
                  </p>
                  {address.landmark && (
                    <p className="text-xs text-gray-500 pt-1 flex items-center gap-1">
                      <MapPin size={12} /> Near {address.landmark}
                    </p>
                  )}
                  <p className="pt-2 font-medium text-gray-800">
                    {address.phone}
                  </p>
                </div>
              </motion.button>
            );
          })}

          {/* Add New Address Card - Always visible at end of list */}
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Link
              href={addAddressHref}
              className="flex flex-col items-center justify-center w-full h-full min-h-45 p-5 rounded-2xl border-2 border-dashed border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 group text-center"
            >
              <div className={`
                w-12 h-12 rounded-full bg-gray-100 group-hover:bg-white flex items-center justify-center mb-3 transition-colors
                ${isMagikPro ? 'group-hover:text-blue-600' : 'group-hover:text-emerald-600'} text-gray-400
              `}>
                <Plus size={24} />
              </div>
              <span className="font-semibold text-gray-900">Add New Address</span>
              <span className="text-xs text-gray-500 mt-1">Deliver to a different location</span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Expand/Collapse Toggle */}
      {addresses.length > 3 && (
        <div className="text-center pt-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className={`text-sm font-semibold ${primaryText} hover:underline decoration-2 underline-offset-4 transition-all`}
          >
            {showAll ? 'Show Less' : `View ${addresses.length - 3} more addresses`}
          </button>
        </div>
      )}

      {/* Mobile-only Add Button (Extra visibility) */}
      <div className="block sm:hidden mt-4">
        <Link
          href={addAddressHref}
          className={`flex items-center justify-center w-full space-x-2 px-4 py-3 border border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50`}
        >
          <Plus size={18} />
          <span>Add Another Address</span>
        </Link>
      </div>
    </div>
  );
}
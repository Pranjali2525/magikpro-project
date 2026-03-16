'use client';

import { Address } from '../../../../types/address';
import { Home, Briefcase, MapPin, Phone, Edit, Trash2, Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface AddressCardProps {
  address: Address;
  isDefault: boolean;
  onEdit: (address: Address) => void;
  onDelete: (address: Address) => void;
  onSetDefault: (id: string) => void;
  theme: any;
}

export default function AddressCard({ 
  address, 
  isDefault, 
  onEdit, 
  onDelete, 
  onSetDefault,
  theme 
}: AddressCardProps) {
  const isMagikPro = theme.name === 'magikpro';
  
  // Theme styling
  const activeBorder = isMagikPro ? 'border-blue-500' : 'border-emerald-500';
  const activeBg = isMagikPro ? 'bg-blue-50' : 'bg-emerald-50';
  const activeText = isMagikPro ? 'text-blue-700' : 'text-emerald-700';
  const activeIcon = isMagikPro ? 'text-blue-600' : 'text-emerald-600';
  const hoverRing = isMagikPro ? 'group-hover:ring-blue-100' : 'group-hover:ring-emerald-100';

  const getTypeConfig = () => {
    switch (address.type) {
      case 'home':
        return { icon: Home, label: 'Home' };
      case 'office':
        return { icon: Briefcase, label: 'Office' };
      default:
        return { icon: MapPin, label: 'Other' };
    }
  };

  const { icon: TypeIcon, label: typeLabel } = getTypeConfig();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`group relative bg-white rounded-2xl overflow-hidden transition-all duration-300 ${
        isDefault 
          ? `border-2 ${activeBorder} shadow-lg shadow-gray-100` 
          : 'border border-gray-200 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100'
      }`}
    >
      {/* Default Indicator */}
      {isDefault && (
        <div className={`absolute top-0 right-0 pl-3 pr-4 py-1.5 rounded-bl-2xl ${activeBg} flex items-center gap-1.5 z-10`}>
          <Check size={14} className={activeIcon} strokeWidth={3} />
          <span className={`text-xs font-bold uppercase tracking-wider ${activeText}`}>Default</span>
        </div>
      )}

      <div className="p-6">
        {/* Header Area */}
        <div className="flex items-start justify-between mb-5">
          {/* Type Badge */}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
            isDefault 
              ? `${activeBg} ${activeBorder} border-opacity-20` 
              : 'bg-gray-50 border-gray-100 text-gray-600'
          }`}>
            <TypeIcon size={14} className={isDefault ? activeIcon : 'text-gray-500'} />
            <span className={`text-xs font-semibold uppercase tracking-wide ${isDefault ? activeText : 'text-gray-600'}`}>
              {typeLabel}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(address); }}
              className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
              title="Edit Address"
            >
              <Edit size={16} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(address); }}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
              title="Delete Address"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {/* Info Area */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-gray-900 text-lg">{address.name}</h3>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Phone size={14} />
              <span>{address.phone}</span>
            </div>
          </div>

          <div className="relative pl-4 border-l-2 border-gray-100 py-1">
            <div className="text-sm text-gray-600 leading-relaxed">
              <p>{address.addressLine1}</p>
              {address.addressLine2 && <p>{address.addressLine2}</p>}
              {address.landmark && (
                <p className="text-xs text-gray-500 mt-1 italic">
                  Near {address.landmark}
                </p>
              )}
              <p className="mt-1 font-medium text-gray-800">
                {address.city}, {address.state} <span className="text-gray-300 mx-1">|</span> {address.pincode}
              </p>
              <p className="text-gray-500 text-xs mt-0.5">{address.country}</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        {!isDefault && (
          <div className="mt-6 pt-4 border-t border-gray-50">
            <button
              onClick={() => onSetDefault(address.id)}
              className={`w-full group/btn flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-gray-300 hover:border-solid hover:bg-gray-50 transition-all text-sm font-medium text-gray-500 hover:text-gray-900`}
            >
              <Star size={16} className={`transition-colors ${isMagikPro ? 'group-hover/btn:text-blue-500' : 'group-hover/btn:text-emerald-500'}`} />
              <span>Set as Default</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
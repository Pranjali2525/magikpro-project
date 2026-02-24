'use client';

import { Address } from '../../../../types/address';
import { Home, Briefcase, MapPin, Phone, User, Star, Edit, Trash2, CheckCircle } from 'lucide-react';
import Badge from '../../../../components/ui/Badge';
import Button from '../../../../components/ui/Button';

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
  const brandColor = isMagikPro ? 'blue' : 'emerald';

  const getTypeIcon = () => {
    switch (address.type) {
      case 'home':
        return <Home size={16} className="text-gray-500" />;
      case 'office':
        return <Briefcase size={16} className="text-gray-500" />;
      default:
        return <MapPin size={16} className="text-gray-500" />;
    }
  };

  const getTypeLabel = () => {
    switch (address.type) {
      case 'home':
        return 'Home';
      case 'office':
        return 'Office';
      default:
        return 'Other';
    }
  };

  return (
    <div className={`bg-white rounded-xl border-2 transition-all ${
      isDefault 
        ? `border-${brandColor}-500 shadow-${brandColor}-100 shadow-lg` 
        : 'border-gray-200 hover:border-gray-300'
    }`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Badge variant={address.type === 'home' ? 'primary' : 'default'} className="capitalize">
              <span className="flex items-center space-x-1">
                {getTypeIcon()}
                <span>{getTypeLabel()}</span>
              </span>
            </Badge>
            {isDefault && (
              <Badge variant="success" className="flex items-center space-x-1">
                <CheckCircle size={12} />
                <span>Default</span>
              </Badge>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(address)}
              className="p-1.5!"
            >
              <Edit size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(address)}
              className="p-1.5! text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>

        {/* Address Details */}
        <div className="space-y-3">
          <div className="flex items-start space-x-2">
            <User size={16} className="text-gray-400 mt-1 shrink-0" />
            <div>
              <p className="font-medium text-gray-900">{address.name}</p>
              <p className="text-sm text-gray-500">{address.phone}</p>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <MapPin size={16} className="text-gray-400 mt-1 shrink-0" />
            <div className="text-sm text-gray-600">
              <p>{address.addressLine1}</p>
              {address.addressLine2 && <p>{address.addressLine2}</p>}
              {address.landmark && <p className="text-gray-500">Landmark: {address.landmark}</p>}
              <p>{address.city}, {address.state} - {address.pincode}</p>
              <p className="text-gray-500">{address.country}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        {!isDefault && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSetDefault(address.id)}
              className="text-sm"
            >
              Set as Default
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
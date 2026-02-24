'use client';

import { MapPin, Plus } from 'lucide-react';
import Button from '../../../../components/ui/Button';

interface EmptyStateProps {
  theme: any;
  onAddClick?: () => void;
}

export default function EmptyState({ theme, onAddClick }: EmptyStateProps) {
  const isMagikPro = theme.name === 'magikpro';

  return (
    <div className="text-center py-16 px-4">
      <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${
        isMagikPro ? 'bg-blue-50' : 'bg-emerald-50'
      } mb-6`}>
        <MapPin size={32} className={isMagikPro ? 'text-blue-500' : 'text-emerald-500'} />
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        No addresses saved yet
      </h3>
      
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        Add your first address to make checkout faster and manage your deliveries easily.
      </p>

      {onAddClick && (
        <Button
          onClick={onAddClick}
          variant="primary"
          className={`inline-flex items-center space-x-2 ${
            isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          <Plus size={18} />
          <span>Add New Address</span>
        </Button>
      )}
    </div>
  );
}
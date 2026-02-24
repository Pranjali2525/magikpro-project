'use client';

import { Address } from '../../../../types/address';
import AddressCard from './AddressCard';
import EmptyState from './EmptyState';
import { AddressCardSkeleton } from '../../../../components/ui/Skeleton';

interface AddressListProps {
  addresses: Address[];
  isLoading: boolean;
  defaultAddressId?: string;
  onEdit: (address: Address) => void;
  onDelete: (address: Address) => void;
  onSetDefault: (id: string) => void;
  theme: any;
}

export default function AddressList({ 
  addresses, 
  isLoading, 
  defaultAddressId,
  onEdit, 
  onDelete, 
  onSetDefault,
  theme 
}: AddressListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <AddressCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (addresses.length === 0) {
    return <EmptyState theme={theme} />;
  }

  // Sort addresses: default first, then by createdAt
  const sortedAddresses = [...addresses].sort((a, b) => {
    if (a.isDefault) return -1;
    if (b.isDefault) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {sortedAddresses.map((address) => (
        <AddressCard
          key={address.id}
          address={address}
          isDefault={address.id === defaultAddressId}
          onEdit={onEdit}
          onDelete={onDelete}
          onSetDefault={onSetDefault}
          theme={theme}
        />
      ))}
    </div>
  );
}
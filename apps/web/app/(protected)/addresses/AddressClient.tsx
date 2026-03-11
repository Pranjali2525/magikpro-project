'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAddresses } from '../../../lib/hooks/useAddresses';
import { Address } from '../../../types/address';
import AddressList from './components/AddressList';
import AddressFormModal from './components/AddressFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Button from '../../../components/ui/Button';
import Card, { CardBody } from '../../../components/ui/Card';
import { Plus, MapPin, Info } from 'lucide-react';
import { AddressFormData } from '../../../types/address';

interface AddressClientProps {
  theme: any;
  brand: string;
}

export default function AddressClient({ theme, brand }: AddressClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [addressToDelete, setAddressToDelete] = useState<Address | null>(null);

  const { 
    addresses, 
    isLoading, 
    createAddress, 
    updateAddress, 
    deleteAddress, 
    setDefaultAddress 
  } = useAddresses();

  const isMagikPro = theme.name === 'magikpro';
  const brandColor = isMagikPro ? 'blue' : 'emerald';
  const shouldOpenAddAddress = searchParams.get('addNew') === '1';
  const returnTo = searchParams.get('returnTo');
  const safeReturnTo =
    returnTo && returnTo.startsWith('/') && !returnTo.startsWith('//')
      ? returnTo
      : null;

  useEffect(() => {
    if (shouldOpenAddAddress) {
      setSelectedAddress(null);
      setIsFormModalOpen(true);
    }
  }, [shouldOpenAddAddress]);

  const handleAddAddress = () => {
    setSelectedAddress(null);
    setIsFormModalOpen(true);
  };

  const handleEditAddress = (address: Address) => {
    setSelectedAddress(address);
    setIsFormModalOpen(true);
  };

  const handleDeleteClick = (address: Address) => {
    setAddressToDelete(address);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (addressToDelete) {
      await deleteAddress(addressToDelete.id);
    }
  };

  const handleSetDefault = async (id: string) => {
    await setDefaultAddress(id);
  };

  const handleFormSubmit = async (data: AddressFormData) => {
    if (selectedAddress) {
      await updateAddress(selectedAddress.id, data);
    } else {
      await createAddress(data);
      if (safeReturnTo) {
        router.push(safeReturnTo);
      }
    }
  };

  const defaultAddress = addresses.find(addr => addr.isDefault);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Addresses</h1>
            <p className="text-gray-500 mt-1">
              Manage your shipping addresses for faster checkout
            </p>
          </div>
          <Button
            onClick={handleAddAddress}
            variant="primary"
            className={`mt-4 sm:mt-0 inline-flex items-center space-x-2 ${
              isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <Plus size={18} />
            <span>Add New Address</span>
          </Button>
        </div>

        {/* Default Address Highlight */}
        {defaultAddress && !isLoading && (
          <Card className="mb-8 border-2 border-green-200 bg-green-50">
            <CardBody className="flex items-start space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <MapPin className="text-green-600" size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-gray-900">Default Address</h3>
                  <span className="px-2 py-0.5 bg-green-200 text-green-700 text-xs rounded-full">
                    Default
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {defaultAddress.name} - {defaultAddress.addressLine1}, {defaultAddress.city}, {defaultAddress.state} - {defaultAddress.pincode}
                </p>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Info Card */}
        <Card className="mb-8 bg-blue-50 border-blue-200">
          <CardBody className="flex items-start space-x-3">
            <Info className="text-blue-500 shrink-0" size={20} />
            <p className="text-sm text-blue-700">
              You can have multiple addresses. The default address will be selected automatically during checkout.
            </p>
          </CardBody>
        </Card>

        {/* Address List */}
        <AddressList
          addresses={addresses}
          isLoading={isLoading}
          defaultAddressId={defaultAddress?.id}
          onEdit={handleEditAddress}
          onDelete={handleDeleteClick}
          onSetDefault={handleSetDefault}
          theme={theme}
        />

        {/* Modals */}
        <AddressFormModal
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          onSubmit={handleFormSubmit}
          address={selectedAddress}
          theme={theme}
        />

        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          addressName={addressToDelete ? 
            `${addressToDelete.addressLine1}, ${addressToDelete.city}` : 
            'this address'
          }
          theme={theme}
        />
      </div>
    </div>
  );
}
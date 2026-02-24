export type AddressType = 'home' | 'office' | 'other';

export interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string | null;
  landmark?: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  type: AddressType;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AddressFormData {
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  country?: string;
  type: AddressType;
  isDefault?: boolean;
}

export type CreateAddressInput = AddressFormData;
export type UpdateAddressInput = Partial<AddressFormData>;

export interface AddressListResponse {
  addresses: Address[];
  total: number;
  defaultAddressId?: string;
}

export interface AddressResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    address: Address;
  };
}

export interface AddressesResponse {
  status: 'success' | 'error';
  message?: string;
  data?: AddressListResponse;
}
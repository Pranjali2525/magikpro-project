import { Response } from 'express';
import mongoose from 'mongoose';
import Address from '../models/AddressModel';
import { 
  AuthRequest, 
  CreateAddressInput, 
  UpdateAddressInput,
  AddressResponse,
  AddressListResponse,
  ApiResponse 
} from '../types/address.types';

// Helper to format address response
const formatAddress = (address: any): AddressResponse => ({
  id: address._id.toString(),
  name: address.name,
  phone: address.phone,
  addressLine1: address.addressLine1,
  addressLine2: address.addressLine2,
  landmark: address.landmark,
  city: address.city,
  state: address.state,
  pincode: address.pincode,
  country: address.country,
  type: address.type,
  isDefault: address.isDefault,
  createdAt: address.createdAt.toISOString(),
  updatedAt: address.updatedAt.toISOString(),
});

// ==================== GET ALL ADDRESSES ====================
export const getAddresses = async (
  req: AuthRequest,
  res: Response<ApiResponse<AddressListResponse>>
) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found',
      });
    }

    // Get all addresses for user
    const addresses = await Address.find({ userId, brand })
      .sort({ isDefault: -1, createdAt: -1 })
      .lean();

    // Find default address
    const defaultAddress = addresses.find(addr => addr.isDefault);

    const formattedAddresses = addresses.map(formatAddress);

    return res.status(200).json({
      status: 'success',
      data: {
        addresses: formattedAddresses,
        total: addresses.length,
        defaultAddressId: defaultAddress?._id.toString(),
      },
    });

  } catch (error) {
    console.error('Get addresses error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch addresses',
    });
  }
};

// ==================== GET SINGLE ADDRESS ====================
export const getAddressById = async (
  req: AuthRequest,
  res: Response<ApiResponse<{ address: AddressResponse }>>
) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;
    const { id } = (req as any).params;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found',
      });
    }

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid address ID',
      });
    }

    const address = await Address.findOne({ 
      _id: id, 
      userId, 
      brand 
    }).lean();

    if (!address) {
      return res.status(404).json({
        status: 'error',
        message: 'Address not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      data: {
        address: formatAddress(address),
      },
    });

  } catch (error) {
    console.error('Get address by id error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch address',
    });
  }
};

// ==================== CREATE ADDRESS ====================
export const createAddress = async (
  req: AuthRequest<{}, {}, CreateAddressInput>,
  res: Response<ApiResponse<{ address: AddressResponse }>>
) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;
    const addressData = req.body;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found',
      });
    }

    // Validate required fields
    const requiredFields = ['name', 'phone', 'addressLine1', 'city', 'state', 'pincode'];
    for (const field of requiredFields) {
      if (!addressData[field as keyof CreateAddressInput]) {
        return res.status(400).json({
          status: 'error',
          message: `${field} is required`,
        });
      }
    }

    // Validate phone
    if (!/^[0-9]{10}$/.test(addressData.phone)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please enter a valid 10-digit phone number',
      });
    }

    // Validate pincode
    if (!/^[1-9][0-9]{5}$/.test(addressData.pincode)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please enter a valid 6-digit pincode',
      });
    }

    // Check if this is the first address - make it default
    const addressCount = await Address.countDocuments({ userId, brand });
    const isDefault = addressCount === 0 ? true : addressData.isDefault || false;

    // If setting as default, remove default from others
    if (isDefault) {
      await Address.updateMany(
        { userId, brand },
        { $set: { isDefault: false } }
      );
    }

    // Create address
    const address = await Address.create({
      userId,
      brand,
      ...addressData,
      country: addressData.country || 'India',
      isDefault,
    });

    return res.status(201).json({
      status: 'success',
      message: 'Address created successfully',
      data: {
        address: formatAddress(address),
      },
    });

  } catch (error: any) {
    console.error('Create address error:', error);
    
    // Handle duplicate key error if any
    if (error.code === 11000) {
      return res.status(400).json({
        status: 'error',
        message: 'Address already exists',
      });
    }

    return res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to create address',
    });
  }
};

// ==================== UPDATE ADDRESS ====================
export const updateAddress = async (
  req: AuthRequest<{ id: string }, {}, UpdateAddressInput>,
  res: Response<ApiResponse<{ address: AddressResponse }>>
) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;
    const { id } = req.params;
    const updateData = req.body;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found',
      });
    }

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid address ID',
      });
    }

    // Find address
    const address = await Address.findOne({ _id: id, userId, brand });
    if (!address) {
      return res.status(404).json({
        status: 'error',
        message: 'Address not found',
      });
    }

    // Validate phone if provided
    if (updateData.phone && !/^[0-9]{10}$/.test(updateData.phone)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please enter a valid 10-digit phone number',
      });
    }

    // Validate pincode if provided
    if (updateData.pincode && !/^[1-9][0-9]{5}$/.test(updateData.pincode)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please enter a valid 6-digit pincode',
      });
    }

    // If setting as default, remove default from others
    if (updateData.isDefault === true && !address.isDefault) {
      await Address.updateMany(
        { userId, brand, _id: { $ne: id } },
        { $set: { isDefault: false } }
      );
    }

    // Update address
    const updatedAddress = await Address.findOneAndUpdate(
      { _id: id, userId, brand },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedAddress) {
      return res.status(404).json({
        status: 'error',
        message: 'Address not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Address updated successfully',
      data: {
        address: formatAddress(updatedAddress),
      },
    });

  } catch (error) {
    console.error('Update address error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update address',
    });
  }
};

// ==================== DELETE ADDRESS ====================
export const deleteAddress = async (
  req: AuthRequest<{ id: string }>,
  res: Response<ApiResponse>
) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;
    const { id } = req.params;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found',
      });
    }

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid address ID',
      });
    }

    const address = await Address.findOne({ _id: id, userId, brand });
    if (!address) {
      return res.status(404).json({
        status: 'error',
        message: 'Address not found',
      });
    }

    // Check if this is default address
    const wasDefault = address.isDefault;

    // Delete address
    await Address.deleteOne({ _id: id, userId, brand });

    // If deleted address was default, set another address as default
    if (wasDefault) {
      const nextAddress = await Address.findOne({ userId, brand })
        .sort({ createdAt: -1 });
      
      if (nextAddress) {
        await Address.findByIdAndUpdate(nextAddress._id, { isDefault: true });
      }
    }

    return res.status(200).json({
      status: 'success',
      message: 'Address deleted successfully',
    });

  } catch (error) {
    console.error('Delete address error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to delete address',
    });
  }
};

// ==================== SET DEFAULT ADDRESS ====================
export const setDefaultAddress = async (
  req: AuthRequest<{ id: string }>,
  res: Response<ApiResponse>
) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;
    const { id } = req.params;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found',
      });
    }

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid address ID',
      });
    }

    // Check if address exists
    const address = await Address.findOne({ _id: id, userId, brand });
    if (!address) {
      return res.status(404).json({
        status: 'error',
        message: 'Address not found',
      });
    }

    // Remove default from all addresses
    await Address.updateMany(
      { userId, brand },
      { $set: { isDefault: false } }
    );

    // Set this address as default
    await Address.findByIdAndUpdate(id, { isDefault: true });

    return res.status(200).json({
      status: 'success',
      message: 'Default address updated successfully',
    });

  } catch (error) {
    console.error('Set default address error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to set default address',
    });
  }
};
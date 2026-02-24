import { Request, Response } from 'express';
import User from '../models/UsersModel';
import bcrypt from 'bcryptjs';

// Extend Request type to include user from auth middleware
interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
    brand: string;
  };
}

// ==================== GET PROFILE ====================
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found in request'
      });
    }

    // Find user by ID and brand (extra security)
    const user = await User.findOne({ 
      _id: userId, 
      brand: brand,
      isActive: true 
    }).select('-password -__v');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone || null,
          avatar: user.avatar || null,
          gender: user.gender || null,
          dateOfBirth: user.dateOfBirth || null,
          role: user.role,
          brand: user.brand,
          createdAt: (user as any).createdAt,
          updatedAt: (user as any).updatedAt
        }
      }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch profile'
    });
  }
};

// ==================== UPDATE PROFILE ====================
export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;
    const { name, phone, gender, dateOfBirth } = req.body;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found in request'
      });
    }

    // Validate input
    if (name && (name.length < 2 || name.length > 50)) {
      return res.status(400).json({
        status: 'error',
        message: 'Name must be between 2 and 50 characters'
      });
    }

    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please enter a valid 10-digit phone number'
      });
    }

    // Build update object (only fields that are provided)
    const updateData: any = {};
    if (name) updateData.name = name.trim();
    if (phone) updateData.phone = phone;
    if (gender) updateData.gender = gender;
    if (dateOfBirth) updateData.dateOfBirth = new Date(dateOfBirth);

    // Update user
    const updatedUser = await User.findOneAndUpdate(
      { _id: userId, brand: brand },
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-password -__v');

    if (!updatedUser) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Profile updated successfully',
      data: {
        user: {
          id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          phone: updatedUser.phone || null,
          avatar: updatedUser.avatar || null,
          gender: updatedUser.gender || null,
          dateOfBirth: updatedUser.dateOfBirth || null,
          role: updatedUser.role,
          brand: updatedUser.brand
        }
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update profile'
    });
  }
};

// ==================== CHANGE PASSWORD ====================
export const changePassword = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found in request'
      });
    }

    // Validate input
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        status: 'error',
        message: 'All password fields are required'
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        status: 'error',
        message: 'New password and confirm password do not match'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must be at least 6 characters'
      });
    }

    // Check password strength
    const hasLetter = /[a-zA-Z]/.test(newPassword);
    const hasNumber = /\d/.test(newPassword);
    if (!hasLetter || !hasNumber) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must contain at least one letter and one number'
      });
    }

    // Find user with password field
    const user = await User.findOne({ 
      _id: userId, 
      brand: brand,
      isActive: true 
    }).select('+password');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // Verify current password
    const isPasswordValid = await user.comparePassword(currentPassword);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Current password is incorrect'
      });
    }

    // Check if new password is same as old
    const isSamePassword = await bcrypt.compare(newPassword, user.password);
    if (isSamePassword) {
      return res.status(400).json({
        status: 'error',
        message: 'New password must be different from current password'
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      status: 'success',
      message: 'Password changed successfully'
    });

  } catch (error) {
    console.error('Change password error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to change password'
    });
  }
};

// ==================== UPLOAD AVATAR ====================
export const uploadAvatar = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brand = req.user?.brand;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found in request'
      });
    }

    // Check if file was uploaded (you'll need multer middleware)
    if (!(req as any).file) {
      return res.status(400).json({
        status: 'error',
        message: 'No image file provided'
      });
    }

    // Get file URL (depends on your storage solution)
    const avatarUrl = `/uploads/avatars/${(req as any).file.filename}`; // Example path

    // Update user avatar
    const updatedUser = await User.findOneAndUpdate(
      { _id: userId, brand: brand },
      { $set: { avatar: avatarUrl } },
      { new: true }
    ).select('-password -__v');

    return res.status(200).json({
      status: 'success',
      message: 'Avatar uploaded successfully',
      data: {
        avatar: updatedUser?.avatar
      }
    });

  } catch (error) {
    console.error('Upload avatar error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to upload avatar'
    });
  }
};
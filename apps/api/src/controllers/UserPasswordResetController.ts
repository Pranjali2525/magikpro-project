import { Request, Response } from 'express';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import User from '../models/UsersModel';
import Brand from '../models/BrandModel';
import emailService from '../services/email.service';

// ==================== FORGOT PASSWORD ====================
export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const brandSlug = req.headers['x-brand'] as string;

    if (!email) {
      return res.status(400).json({
        status: 'error',
        message: 'Email is required'
      });
    }

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header is required'
      });
    }

    // Find brand
    const brand = await Brand.findOne({ slug: brandSlug });
    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    // Find user by email and brand
    const user = await User.findOne({
      email: email.toLowerCase(),
      brand: brandSlug
    });

    // Always return success even if user not found (security)
    if (!user) {
      return res.status(200).json({
        status: 'success',
        message: 'If an account exists with this email, you will receive a password reset link.'
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    
    // Hash token before saving to database
    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    // Save to user
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
    await user.save();

    // Create reset URL
    const resetUrl = `https://${brand.domain}/reset-password?token=${resetToken}`;

    // Send email
    try {
      await emailService.sendEmail(
        brand._id.toString(),
        user.email,
        'passwordReset',
        {
          userName: user.name,
          resetLink: resetUrl,
          brand: brand
        }
      );
      console.log(`✅ Password reset email sent to ${user.email}`);
    } catch (emailError) {
      console.error('❌ Failed to send password reset email:', emailError);
    }

    return res.status(200).json({
      status: 'success',
      message: 'If an account exists with this email, you will receive a password reset link.'
    });

  } catch (error) {
    console.error('Forgot password error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to process request'
    });
  }
};

// ==================== RESET PASSWORD ====================
export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body;
    const brandSlug = req.headers['x-brand'] as string;

    if (!token || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Token and new password are required'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must be at least 6 characters'
      });
    }

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header is required'
      });
    }

    // Hash the token to compare with stored hash
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    // Find user with valid token
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
      brand: brandSlug
    });

    if (!user) {
      return res.status(400).json({
        status: 'error',
        message: 'Password reset token is invalid or has expired'
      });
    }

    // Update password
    user.password = password; // Will be hashed by pre-save hook
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return res.status(200).json({
      status: 'success',
      message: 'Password has been reset successfully. You can now login with your new password.'
    });

  } catch (error) {
    console.error('Reset password error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to reset password'
    });
  }
};

// ==================== VERIFY RESET TOKEN ====================
export const verifyResetToken = async (req: Request, res: Response) => {
  try {
    const { token } = req.params;
    const brandSlug = req.headers['x-brand'] as string;

    if (!token) {
      return res.status(400).json({
        status: 'error',
        message: 'Token is required'
      });
    }

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header is required'
      });
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token as string)
      .digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
      brand: brandSlug
    });

    if (!user) {
      return res.status(400).json({
        status: 'error',
        message: 'Token is invalid or has expired'
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Token is valid'
    });

  } catch (error) {
    console.error('Verify token error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to verify token'
    });
  }
};
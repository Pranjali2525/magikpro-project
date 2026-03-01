import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/UsersModel';
import { RegisterInput, LoginInput, AuthResponse } from '../types/userAuth.types';
import emailService from '../services/email.service'; 

// Generate JWT token
const generateToken = (userId: string, role: string, brand: string): string => {
  return jwt.sign(
    { id: userId, role, brand },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' } as jwt.SignOptions
  );
};

// ==================== SIGNUP ====================
export const signup = async (
  req: Request<{}, {}, RegisterInput>,
  res: Response
): Promise<Response<AuthResponse>> => {
  try {
    const { name, email, password } = req.body;
    
    // Brand is already validated and attached by middleware
    const brand = (req as any).brand!;

    // Check if email exists in THIS brand
    const existingUser = await User.findOne({ 
      email: email.toLowerCase(),
      brand: brand.slug
    });

    if (existingUser) {
      return res.status(409).json({
        status: 'error',
        message: `Email already registered with ${brand.name}`
      });
    }

    // Create user
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password,
      role: 'customer',
      brand: brand.slug,
      isActive: true
    });

    // Generate token
    const token = generateToken(user._id.toString(), user.role, user.brand);

    // send mail.
    try {
      await emailService.sendEmail(
        brand.id, 
        user.email,
        'welcome',
        { 
          userName: user.name,
          loginLink: `https://${brand.domain}/login`
        }
      );
      console.log(`✅ Welcome email sent to ${user.email}`);
    } catch (emailError) {
      console.error('❌ Failed to send welcome email:', emailError);
    }

    // Remove password from output
    const userResponse = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      brand: user.brand
    };

    return res.status(201).json({
      status: 'success',
      message: 'Registration successful',
      data: {
        user: userResponse,
        accessToken: token
      }
    });

  } catch (error) {
    console.error('Signup error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Unable to register. Please try again later.'
    });
  }
};

// ==================== LOGIN ====================
export const login = async (
  req: Request<{}, {}, LoginInput>,
  res: Response
): Promise<Response<AuthResponse>> => {
  try {
    const { email, password } = req.body;
    
    // Brand is already validated and attached by middleware
    const brand = (req as any).brand!;

    // Find user with password
    const user = await User.findOne({ 
      email: email.toLowerCase(),
      brand: brand.slug
    }).select('+password');

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password'
      });
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password'
      });
    }

    // Check if account is active
    if (!user.isActive) {
      return res.status(403).json({
        status: 'error',
        message: 'Your account has been deactivated. Please contact support.'
      });
    }

    // Generate token
    const token = generateToken(user._id.toString(), user.role, user.brand);

    // Remove password from output
    const userResponse = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      brand: user.brand
    };

    return res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: {
        user: userResponse,
        accessToken: token
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Unable to login. Please try again later.'
    });
  }
};

// ==================== LOGOUT ====================
export const logout = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // JWT is stateless, so we just need to clear client-side storage
    // You can add token to blacklist if you want to invalidate it server-side
    return res.status(200).json({
      status: 'success',
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Unable to logout. Please try again.'
    });
  }
};

// ==================== GET CURRENT USER ====================
export const getCurrentUser = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // User is attached by auth middleware
    const user = (req as any).user;

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Not authenticated'
      });
    }

    const userData = await User.findById(user.id).select('-password');

    return res.status(200).json({
      status: 'success',
      data: {
        user: userData
      }
    });

  } catch (error) {
    console.error('Get current user error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Unable to fetch user data'
    });
  }
};
import User from "../models/UsersModel";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";



// ==================== TYPES ====================
interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

interface LoginBody {
  email: string;
  password: string;
}

interface RefreshTokenRequest extends Request {
  cookies: {
    refreshToken?: string;
  };
}

// ==================== SIGNUP ====================
export const signup = async (
  req: Request<{}, {}, RegisterBody>,
  res: Response
) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        status: "failed",
        message: "All fields are required",
      });
    }

    // GET BRAND ONLY FROM HEADER - NO DEFAULTS
    const brand = req.headers['x-brand'] as string;

    // Validate brand exists
    if (!brand) {
      return res.status(400).json({
        status: "failed",
        message: "Brand header (x-brand) is required",
      });
    }

    // Validate brand value
    if (brand !== 'magikpro' && brand !== 'nutrinative') {
      return res.status(400).json({
        status: "failed",
        message: "Invalid brand. Must be 'magikpro' or 'nutrinative'",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check if email exists in THIS brand only
    const existingUser = await User.findOne({ 
      email: normalizedEmail,
      brand: brand
    });

    if (existingUser) {
      return res.status(400).json({
        status: "failed",
        message: `Email already exists in ${brand} store`,
      });
    }

    // Create user with brand from header
    const newUser = await User.create({
      name,
      email: normalizedEmail,
      password,
      role: "admin", // Default role for regular users
      brand: brand,
      isActive: true
    });

    return res.status(201).json({
      status: "success",
      message: "Registration successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        brand: newUser.brand,
      },
    });

  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      status: "failed",
      message: "Unable to register, please try again later",
    });
  }
};

// ==================== LOGIN ====================
export const login = async (
  req: Request<{}, {}, LoginBody>,
  res: Response
) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // GET BRAND ONLY FROM HEADER
    const brand = req.headers['x-brand'] as string;

    // Validate brand exists
    if (!brand) {
      return res.status(400).json({
        message: "Brand header (x-brand) is required",
      });
    }

    // Validate brand value
    if (brand !== 'magikpro' && brand !== 'nutrinative') {
      return res.status(400).json({
        message: "Invalid brand. Must be 'magikpro' or 'nutrinative'",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Find user in the specified brand only
    const user = await User.findOne({ 
      email: normalizedEmail,
      brand: brand
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(403).json({
        message: "Your account has been deactivated. Please contact support.",
      });
    }

    // Generate tokens
    const tokenPayload = { 
      id: user._id, 
      role: user.role,
      brand: user.brand 
    };

    const accessToken = jwt.sign(
      tokenPayload,
      process.env.ACCESS_TOKEN_SECRET!,
      { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
      tokenPayload,
      process.env.REFRESH_TOKEN_SECRET!,
      { expiresIn: "7d" }
    );

    // Set refresh token in HTTP-only cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: "/api/auth/refresh-token"
    });

    return res.status(200).json({
      status: "success",
      message: "Login successful",
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        brand: user.brand,
      },
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// ==================== REFRESH TOKEN ====================
export const refreshToken = async (
  req: RefreshTokenRequest,
  res: Response
) => {
  try {
    // GET BRAND FROM HEADER
    const brand = req.headers['x-brand'] as string;

    // Validate brand
    if (!brand || (brand !== 'magikpro' && brand !== 'nutrinative')) {
      return res.status(400).json({
        status: "failed",
        message: "Valid brand header (x-brand) is required",
      });
    }

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        status: "failed",
        message: "No refresh token provided"
      });
    }

    // Verify refresh token
    let decoded: any;
    try {
      decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!);
      
      // Verify the brand in token matches header
      if (decoded.brand !== brand) {
        throw new Error('Brand mismatch');
      }
    } catch (error) {
      // Clear invalid refresh token
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/api/auth/refresh-token"
      });
      
      return res.status(403).json({
        status: "failed",
        message: "Invalid or expired refresh token"
      });
    }

    // Find user
    const user = await User.findById(decoded.id);
    if (!user || user.brand !== brand) {
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/api/auth/refresh-token"
      });
      
      return res.status(404).json({
        status: "failed",
        message: "User not found"
      });
    }

    // Check if user is active
    if (!user.isActive) {
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/api/auth/refresh-token"
      });

      return res.status(403).json({
        status: "failed",
        message: "Your account has been deactivated"
      });
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { id: user._id, role: user.role, brand: user.brand },
      process.env.ACCESS_TOKEN_SECRET!,
      { expiresIn: "15m" }
    );

    // Optional: Generate new refresh token (token rotation)
    const newRefreshToken = jwt.sign(
      { id: user._id, role: user.role, brand: user.brand },
      process.env.REFRESH_TOKEN_SECRET!,
      { expiresIn: "7d" }
    );

    // Set new refresh token in cookie
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/api/auth/refresh-token"
    });

    return res.status(200).json({
      status: "success",
      message: "Token refreshed successfully",
      accessToken: newAccessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        brand: user.brand
      }
    });

  } catch (error) {
    console.error("Error refreshing token:", error);
    return res.status(500).json({
      status: "failed",
      message: "Server error"
    });
  }
};

// ==================== LOGOUT ====================
export const logout = (req: Request, res: Response) => {
  try {
    // Clear refresh token cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/auth/refresh-token"
    });

    // Clear any other cookies if needed
    res.clearCookie("jwt", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      status: "success",
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Error in logout controller:", error);
    return res.status(500).json({
      status: "failed",
      message: "Internal Server Error",
    });
  }
};

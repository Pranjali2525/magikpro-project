import { Request, Response } from "express";
import User from "../models/UsersModel";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const generateToken = (id: string) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );
};


export const setupAdmin = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const adminExists = await User.findOne({ role: "admin" });
    if (adminExists) {
      return res.status(400).json({ 
        success: false,
        message: "Admin already exists. Please login instead." 
      });
    }

    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false,
        message: "Please provide name, email and password" 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        success: false,
        message: "Password must be at least 6 characters long" 
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: "Email already exists" 
      });
    }

    const admin = await User.create({
      name,
      email,
      password,
      role: "admin",
      brand: "magikpro",
      isActive: true
    });

    const token = generateToken(admin._id.toString());

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    const userData = {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    };

    res.status(201).json({
      success: true,
      message: "Admin created successfully",
      token,
      user: userData
    });

  } catch (error) {
    console.error("❌❌❌ Setup admin error details:", {
      error: error,
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : "No stack trace",
      name: error instanceof Error ? error.name : "Unknown"
    });
    
    res.status(500).json({ 
      success: false,
      message: "Internal server error",
      error: error instanceof Error ? error.message : String(error)
    });
  }
};

export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: "Please provide email and password" 
      });
    }

    const admin = await User.findOne({ 
      email,
      role: "admin"
    });

    if (!admin) {
      return res.status(401).json({ 
        success: false,
        message: "Invalid credentials" 
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false,
        message: "Invalid credentials" 
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({ 
        success: false,
        message: "Account is deactivated. Contact support." 
      });
    }

    const token = generateToken(admin._id.toString());

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    const adminData = {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    };

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: adminData
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: "Internal server error" 
    });
  }
};

export const adminLogout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("adminToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict"
    });

    res.status(200).json({
      success: true,
      message: "Logout successful"
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: "Internal server error" 
    });
  }
};

export const getAdminProfile = async (req: Request, res: Response) => {
  try {
    const admin = await User.findById((req as any).user?.id).select("-password");
    
    if (!admin) {
      return res.status(404).json({ 
        success: false,
        message: "Admin not found" 
      });
    }

    res.status(200).json({
      success: true,
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: "Internal server error" 
    });
  }
};
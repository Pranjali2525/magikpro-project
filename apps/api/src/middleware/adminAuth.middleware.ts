import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/UsersModel";

interface JwtPayload {
  id: string;
}

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let token;

    if (req.cookies?.adminToken) {
      token = req.cookies.adminToken;
    } else if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: "Not authorized. Please login." 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ 
        success: false,
        message: "User not found" 
      });
    }

    if (!user.isActive) {
      return res.status(401).json({ 
        success: false,
        message: "Account is deactivated" 
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ 
        success: false,
        message: "Access denied. Admin only." 
      });
    }

    req.user = user;
    next();

  } catch (error) {
    return res.status(401).json({ 
      success: false,
      message: "Not authorized. Invalid token." 
    });
  }
};
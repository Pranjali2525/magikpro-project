import { Request, Response } from "express";
import User from "../models/UsersModel";
import mongoose from "mongoose";

const getStringParam = (param: string | string[] | undefined): string => {
  if (!param) return "";
  return Array.isArray(param) ? param[0] : param;
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const brand = getStringParam(req.query.brand as any);
    const role = getStringParam(req.query.role as any);
    const status = getStringParam(req.query.status as any);
    const search = getStringParam(req.query.search as any);
    const page = parseInt(getStringParam(req.query.page as any) || "1");
    const limit = parseInt(getStringParam(req.query.limit as any) || "10");

    // Build filter - 
    const filter: any = {
      role: { $in: ["customer"] } // Only show customers
    };
    
    if (brand) {
      filter.brand = brand;
    }
    
    if (role && role !== "all") {
      filter.role = role;
    }
    
    if (status === "active") {
      filter.isActive = true;
    } else if (status === "inactive") {
      filter.isActive = false;
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ];
    }

    // Pagination
    const skip = (page - 1) * limit;

    // Get users
    const users = await User.find(filter)
      .select("-password") // Exclude password
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await User.countDocuments(filter);

    // Get stats
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const activeCustomers = await User.countDocuments({ role: "customer", isActive: true });
    const magikproCustomers = await User.countDocuments({ role: "customer", brand: "magikpro" });
    const nutrinativeCustomers = await User.countDocuments({ role: "customer", brand: "nutrinative" });

    res.status(200).json({
      success: true,
      users,
      stats: {
        total: totalCustomers,
        active: activeCustomers,
        inactive: totalCustomers - activeCustomers,
        magikpro: magikproCustomers,
        nutrinative: nutrinativeCustomers
      },
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Get user's order count and total spent (if you have orders)
    const Order = mongoose.model("Order");
    const orderStats = await Order.aggregate([
      { $match: { "customer.email": user.email } },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalSpent: { $sum: "$totalAmount" }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      user: {
        ...user.toObject(),
        orderStats: orderStats[0] || { totalOrders: 0, totalSpent: 0 }
      }
    });

  } catch (error) {
    console.error("Get user by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    // Remove fields that shouldn't be updated directly
    delete updates.password;
    delete updates._id;
    delete updates.role; // Prevent role changes from this endpoint

    const user = await User.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user
    });

  } catch (error: any) {
    console.error("Update user error:", error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const toggleUserStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Toggle status
    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? "activated" : "deactivated"} successfully`,
      isActive: user.isActive
    });

  } catch (error) {
    console.error("Toggle user status error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Prevent deleting super_admin
    if (user.role === "super_admin") {
      return res.status(403).json({
        success: false,
        message: "Cannot delete super admin"
      });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error("Delete user error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getUserStats = async (req: Request, res: Response) => {
  try {
    const stats = await User.aggregate([
      { $match: { role: "customer" } },
      {
        $facet: {
          overview: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                active: { $sum: { $cond: ["$isActive", 1, 0] } },
                inactive: { $sum: { $cond: ["$isActive", 0, 1] } }
              }
            }
          ],
          byBrand: [
            {
              $group: {
                _id: "$brand",
                count: { $sum: 1 },
                active: { $sum: { $cond: ["$isActive", 1, 0] } }
              }
            }
          ],
          recent: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            { $project: { name: 1, email: 1, brand: 1, isActive: 1, createdAt: 1 } }
          ]
        }
      }
    ]);

    // Get order stats for each user (if needed)
    const Order = mongoose.model("Order");
    const topCustomers = await Order.aggregate([
      {
        $group: {
          _id: "$customer.email",
          totalOrders: { $sum: 1 },
          totalSpent: { $sum: "$totalAmount" }
        }
      },
      { $sort: { totalSpent: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "email",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          name: "$user.name",
          email: "$_id",
          totalOrders: 1,
          totalSpent: 1
        }
      }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        overview: stats[0].overview[0] || { total: 0, active: 0, inactive: 0 },
        byBrand: stats[0].byBrand,
        recent: stats[0].recent,
        topCustomers
      }
    });

  } catch (error) {
    console.error("Get user stats error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
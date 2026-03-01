import { Request, Response } from "express";
import Order from "../models/OrderModel";
import Product from "../models/ProductModel";
import mongoose from "mongoose";
import emailService from "../services/email.service"; 
import Brand from "../models/BrandModel";

const getStringParam = (param: string | string[] | undefined): string => {
  if (!param) return "";
  return Array.isArray(param) ? param[0] : param;
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const brandId = getStringParam(req.query.brandId as any);
    const status = getStringParam(req.query.status as any);
    const paymentStatus = getStringParam(req.query.paymentStatus as any);
    const search = getStringParam(req.query.search as any);
    const page = parseInt(getStringParam(req.query.page as any) || "1");
    const limit = parseInt(getStringParam(req.query.limit as any) || "10");

    // Build filter
    const filter: any = {};
    
    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      filter.brandId = brandId;
    }
    
    if (status) {
      filter.orderStatus = status;
    }
    
    if (paymentStatus) {
      filter.paymentStatus = paymentStatus;
    }
    
    if (search) {
      filter.$or = [
        { orderNumber: { $regex: search, $options: "i" } },
        { "customer.name": { $regex: search, $options: "i" } },
        { "customer.email": { $regex: search, $options: "i" } },
        { "customer.phone": { $regex: search, $options: "i" } }
      ];
    }

    // Pagination
    const skip = (page - 1) * limit;

    // Get orders
    const orders = await Order.find(filter)
      .populate("brandId", "name slug logo")
      .populate("items.productId", "name images")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await Order.countDocuments(filter);

    // Get stats
    const stats = await Order.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
          averageOrderValue: { $avg: "$totalAmount" },
          totalOrders: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      orders,
      stats: stats[0] || { totalRevenue: 0, averageOrderValue: 0, totalOrders: 0 },
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID"
      });
    }

    const order = await Order.findById(id)
      .populate("brandId", "name slug logo email phone")
      .populate("items.productId", "name images price");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      order
    });

  } catch (error) {
    console.error("Get order by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus, trackingNumber, notes } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID"
      });
    }

    const currentOrder = await Order.findById(id).populate("brandId");
    
    if (!currentOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    const oldStatus = currentOrder.orderStatus;

    const updateData: any = {};
    if (orderStatus) updateData.orderStatus = orderStatus;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;
    if (trackingNumber) updateData.trackingNumber = trackingNumber;
    if (notes !== undefined) updateData.notes = notes;

    const order = await Order.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate("brandId", "name slug primaryColor logo emailConfig fromName fromEmail");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    if (orderStatus && oldStatus !== orderStatus) {
      try {
        const brand = order.brandId as any;
        
        await emailService.sendEmail(
          brand._id.toString(),
          order.customer.email,
          'orderStatus',
          { 
            order: order,
            brand: brand
          }
        );
        console.log(`✅ Order status update email sent to ${order.customer.email} for order ${order.orderNumber}`);
      } catch (emailError) {
        console.error('❌ Failed to send order status email:', emailError);
      }
    }

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order
    });

  } catch (error) {
    console.error("Update order error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID"
      });
    }

    // Prevent updating certain fields
    delete updates._id;
    delete updates.orderNumber;
    delete updates.createdAt;
    delete updates.updatedAt;

    const order = await Order.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate("brandId", "name slug");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order
    });

  } catch (error) {
    console.error("Update order error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID"
      });
    }

    const order = await Order.findByIdAndDelete(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // Restore stock if order is cancelled/deleted
    if (order.orderStatus !== "delivered") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { stock: item.quantity }
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully"
    });

  } catch (error) {
    console.error("Delete order error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getOrderStats = async (req: Request, res: Response) => {
  try {
    const brandId = getStringParam(req.query.brandId as any);

    const match: any = {};
    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      match.brandId = new mongoose.Types.ObjectId(brandId);
    }

    const stats = await Order.aggregate([
      { $match: match },
      {
        $facet: {
          overview: [
            {
              $group: {
                _id: null,
                totalOrders: { $sum: 1 },
                totalRevenue: { $sum: "$totalAmount" },
                averageOrderValue: { $avg: "$totalAmount" }
              }
            }
          ],
          byStatus: [
            {
              $group: {
                _id: "$orderStatus",
                count: { $sum: 1 },
                revenue: { $sum: "$totalAmount" }
              }
            }
          ],
          byPaymentStatus: [
            {
              $group: {
                _id: "$paymentStatus",
                count: { $sum: 1 }
              }
            }
          ],
          recentOrders: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            {
              $project: {
                orderNumber: 1,
                totalAmount: 1,
                orderStatus: 1,
                paymentStatus: 1,
                createdAt: 1,
                "customer.name": 1
              }
            }
          ]
        }
      }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        overview: stats[0].overview[0] || { totalOrders: 0, totalRevenue: 0, averageOrderValue: 0 },
        byStatus: stats[0].byStatus,
        byPaymentStatus: stats[0].byPaymentStatus,
        recentOrders: stats[0].recentOrders
      }
    });

  } catch (error) {
    console.error("Get order stats error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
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

export const createOrder = async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      customer,
      items,
      subtotal,
      tax,
      shippingCost,
      discount,
      totalAmount,
      paymentMethod,
      paymentStatus,
      orderStatus,
      notes
    } = req.body;

    // Validate required fields
    if (!brandId || !customer || !items || !items.length) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: brandId, customer, items"
      });
    }

    // Validate brandId
    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    // Check if brand exists
    const brand = await Brand.findById(brandId);
    if (!brand) {
      return res.status(400).json({
        success: false,
        message: "Brand not found"
      });
    }

    // Validate and process items
    const processedItems = [];
    let calculatedSubtotal = 0;

    for (const item of items) {
      if (!item.productId || !item.quantity) {
        return res.status(400).json({
          success: false,
          message: "Each item must have productId and quantity"
        });
      }

      // Get product details
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(400).json({
          success: false,
          message: `Product not found: ${item.productId}`
        });
      }

      // Check stock
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}`
        });
      }

      const itemPrice = item.price || product.price;
      const itemTotal = itemPrice * item.quantity;

      processedItems.push({
        productId: item.productId,
        name: product.name,
        slug: product.slug,
        quantity: item.quantity,
        price: itemPrice,
        total: itemTotal
      });

      calculatedSubtotal += itemTotal;

      // Update stock (reduce by quantity)
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity }
      });
    }

    // Use provided subtotal or calculate from items
    const finalSubtotal = subtotal || calculatedSubtotal;
    
    // Calculate total if not provided
    const finalTotal = totalAmount || (
      finalSubtotal + 
      (tax || 0) + 
      (shippingCost || 0) - 
      (discount || 0)
    );

    // Create order
    const order = await Order.create({
      brandId,
      customer: {
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        address: customer.address,
        city: customer.city || '',
        state: customer.state || '',
        pincode: customer.pincode || '',
        country: customer.country || 'India'
      },
      items: processedItems,
      subtotal: finalSubtotal,
      tax: tax || 0,
      shippingCost: shippingCost || 0,
      discount: discount || 0,
      totalAmount: finalTotal,
      paymentMethod: paymentMethod || 'cash',
      paymentStatus: paymentStatus || 'pending',
      orderStatus: orderStatus || 'pending',
      notes: notes || '',
      createdBy: (req as any).user?._id // Track which admin created this order
    });

    // Populate brand and product info
    await order.populate([
      { path: "brandId", select: "name slug logo email phone primaryColor" },
      { path: "items.productId", select: "name images" }
    ]);

    // Send order confirmation email to customer
    try {
      await emailService.sendEmail(
        brandId.toString(),
        customer.email,
        'orderConfirmation',
        { 
          order: order,
          brand: brand,
          isAdminCreated: true // Flag to indicate admin created order
        }
      );
      console.log(`✅ Order confirmation email sent to ${customer.email} for order ${order.orderNumber}`);
    } catch (emailError) {
      console.error('❌ Failed to send order confirmation email:', emailError);
      // Don't fail the order creation if email fails
    }

    // Send notification to admin
    try {
      // Get admin users for this brand
      const User = mongoose.model("User");
      const admins = await User.find({ 
        brand: brandId,
        role: { $in: ["admin", "super_admin"] }
      });

      for (const admin of admins) {
        await emailService.sendEmail(
          brandId.toString(),
          (admin as any).email,
          'orderConfirmation',
          { 
            order: order,
            brand: brand,
            createdBy: (req as any).user
          }
        );
      }
    } catch (notifyError) {
      console.error('❌ Failed to send admin notification:', notifyError);
    }

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order
    });

  } catch (error: any) {
    console.error("Create order error:", error);
    
    // Check for duplicate order number (shouldn't happen but just in case)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate order number. Please try again."
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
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
import { Request, Response } from "express";
import Order from "../models/OrderModel";
import Product from "../models/ProductModel";
import mongoose from "mongoose";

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
      notes
    } = req.body;

    // Validate required fields
    if (!brandId || !customer || !items || !items.length || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    // Validate brandId
    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    // Validate and process items
    const processedItems = [];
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
          message: `Insufficient stock for ${product.name}`
        });
      }

      processedItems.push({
        productId: item.productId,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        total: product.price * item.quantity
      });

      // Update stock
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity }
      });
    }

    // Create order
    const order = await Order.create({
      brandId,
      customer,
      items: processedItems,
      subtotal: subtotal || processedItems.reduce((sum, item) => sum + item.total, 0),
      tax: tax || 0,
      shippingCost: shippingCost || 0,
      discount: discount || 0,
      totalAmount,
      paymentMethod,
      notes,
      paymentStatus: "pending",
      orderStatus: "pending"
    });

    // Populate brand info
    await order.populate("brandId", "name slug");

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order
    });

  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const trackOrder = async (req: Request, res: Response) => {
  try {
    const { orderNumber } = req.params;

    const order = await Order.findOne({ orderNumber })
      .populate("brandId", "name slug logo")
      .select("-customer.email -customer.phone"); // Hide sensitive info

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        paymentStatus: order.paymentStatus,
        totalAmount: order.totalAmount,
        items: order.items,
        trackingNumber: order.trackingNumber,
        createdAt: order.createdAt
      }
    });

  } catch (error) {
    console.error("Track order error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
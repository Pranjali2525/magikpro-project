import { Response } from 'express';
import mongoose from 'mongoose';
import Order from '../models/OrderModel';
import Cart from '../models/CartModel';
import Address from '../models/AddressModel';
import Product from '../models/ProductModel';
import { razorpayService } from '../services/razorpay.service';
import { AuthRequest, CreateOrderInput, VerifyPaymentInput } from '../types/checkout.types';
import emailService from '../services/email.service';

// Helper to format order response
const formatOrder = (order: any): any => ({
  id: order._id,
  orderNumber: order.orderNumber,
  customer: order.customer,
  items: order.items,
  subtotal: order.subtotal,
  tax: order.tax || 0,
  shippingCost: order.shippingCost || 0,
  discount: order.discount || 0,
  totalAmount: order.totalAmount,
  paymentStatus: order.paymentStatus,
  paymentMethod: order.paymentMethod,
  orderStatus: order.orderStatus,
  createdAt: order.createdAt,
});

// ==================== CREATE RAZORPAY ORDER ====================
export const createRazorpayOrder = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brandId = req.brand?.id;

    if (!userId || !brandId) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Get user's cart
    const cart = await Cart.findOne({ userId, brand: req.brand?.slug });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Cart is empty'
      });
    }

    // Calculate total
    const subtotal = cart.subtotal;
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const shippingCost = subtotal > 500 ? 0 : 40;
    const totalAmount = subtotal + tax + shippingCost;

    // Create Razorpay order
    const razorpayOrder = await razorpayService.createOrder(
      totalAmount,
      `order_${Date.now()}`
    );

    return res.status(200).json({
      status: 'success',
      data: {
        razorpayOrder: {
          id: razorpayOrder.id,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          key: process.env.RAZORPAY_KEY_ID,
        },
        orderSummary: {
          subtotal,
          tax,
          shippingCost,
          total: totalAmount,
        }
      }
    });

  } catch (error) {
    console.error('Create razorpay order error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to create payment order'
    });
  }
};

// ==================== PLACE ORDER (RAZORPAY) ====================
export const placeRazorpayOrder = async (
  req: AuthRequest<{}, {}, VerifyPaymentInput>,
  res: Response
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user?.id;
    const brandId = req.brand?.id;
    const brandSlug = req.brand?.slug;
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    if (!userId || !brandId || !brandSlug) {
      await session.abortTransaction();
      session.endSession();
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Verify payment signature
    const isValid = razorpayService.verifyPayment(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValid) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        status: 'error',
        message: 'Invalid payment signature'
      });
    }

    // Get payment details
    const payment = await razorpayService.getPaymentDetails(razorpay_payment_id);

    // Get user's cart
    const cart = await Cart.findOne({ userId, brand: brandSlug }).session(session);
    
    if (!cart || cart.items.length === 0) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        status: 'error',
        message: 'Cart is empty'
      });
    }

    // Get user's default address
    const address = await Address.findOne({ 
      userId, 
      brand: brandSlug,
      isDefault: true 
    }).session(session);

    if (!address) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        status: 'error',
        message: 'No default address found'
      });
    }

    // Calculate totals
    const subtotal = cart.subtotal;
    const tax = Math.round(subtotal * 0.18);
    const shippingCost = subtotal > 500 ? 0 : 40;
    const totalAmount = subtotal + tax + shippingCost;

    // Check stock for each item
    for (const item of cart.items) {
      const product = await Product.findById(item.productId).session(session);
      if (!product || product.stock < item.quantity) {
        await session.abortTransaction();
        session.endSession();
        return res.status(400).json({
          status: 'error',
          message: `Insufficient stock for ${item.name}`
        });
      }
    }

    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } },
        { session }
      );
    }

    // Create order
    const order = await Order.create([{
      brandId,
      customer: {
        name: address.name,
        phone: address.phone,
        email: req.user?.email || '',
        address: `${address.addressLine1}, ${address.addressLine2 || ''}, ${address.landmark || ''}, ${address.city}, ${address.state} - ${address.pincode}`,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        country: address.country,
      },
      items: cart.items.map((item : any) => ({
        productId: item.productId,
        name: item.name,
        slug: item.slug,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity,
      })),
      subtotal,
      tax,
      shippingCost,
      discount: 0,
      totalAmount,
      paymentStatus: 'paid',
      paymentMethod: 'razorpay',
      orderStatus: 'processing',
      notes: `Payment ID: ${razorpay_payment_id}`,
    }], { session });

    // Clear cart
    cart.items = [];
    cart.totalItems = 0;
    cart.subtotal = 0;
    await cart.save({ session });

    await session.commitTransaction();
    session.endSession();

    try {
      const brand = await mongoose.model('Brand').findById(brandId);
      if (brand) {
        await emailService.sendEmail(
          brandId.toString(),
          order[0].customer.email,
          'orderConfirmation',
          { 
            order: order[0],
            brand: brand
          }
        );
        console.log(`✅ Order confirmation email sent to ${order[0].customer.email}`);
      }
    } catch (emailError) {
      console.error('❌ Failed to send order confirmation email:', emailError);
    }

    return res.status(201).json({
      status: 'success',
      message: 'Order placed successfully',
      data: {
        order: formatOrder(order[0]),
        payment: {
          id: razorpay_payment_id,
          method: payment.method,
          bank: payment.bank,
        }
      }
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error('Place razorpay order error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to place order'
    });
  }
};

// ==================== PLACE ORDER (CASH ON DELIVERY) ====================
export const placeCodOrder = async (
  req: AuthRequest<{}, {}, { addressId: string; notes?: string }>,
  res: Response
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user?.id;
    const brandId = req.brand?.id;
    const brandSlug = req.brand?.slug;
    const { addressId, notes } = req.body;

    if (!userId || !brandId || !brandSlug) {
      await session.abortTransaction();
      session.endSession();
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Get user's cart
    const cart = await Cart.findOne({ userId, brand: brandSlug }).session(session);
    
    if (!cart || cart.items.length === 0) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        status: 'error',
        message: 'Cart is empty'
      });
    }

    // Get selected address
    const address = await Address.findOne({ 
      _id: addressId,
      userId, 
      brand: brandSlug 
    }).session(session);

    if (!address) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        status: 'error',
        message: 'Address not found'
      });
    }

    // Calculate totals
    const subtotal = cart.subtotal;
    const tax = Math.round(subtotal * 0.18);
    const shippingCost = subtotal > 500 ? 0 : 40;
    const totalAmount = subtotal + tax + shippingCost;

    // Check stock for each item
    for (const item of cart.items) {
      const product = await Product.findById(item.productId).session(session);
      if (!product || product.stock < item.quantity) {
        await session.abortTransaction();
        session.endSession();
        return res.status(400).json({
          status: 'error',
          message: `Insufficient stock for ${item.name}`
        });
      }
    }

    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } },
        { session }
      );
    }

    // Create order
    const order = await Order.create([{
      brandId,
      customer: {
        name: address.name,
        phone: address.phone,
        email: req.user?.email || '',
        address: `${address.addressLine1}, ${address.addressLine2 || ''}, ${address.landmark || ''}, ${address.city}, ${address.state} - ${address.pincode}`,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        country: address.country,
      },
      items: cart.items.map((item : any) => ({
        productId: item.productId,
        name: item.name,
        slug: item.slug,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity,
      })),
      subtotal,
      tax,
      shippingCost,
      discount: 0,
      totalAmount,
      paymentStatus: 'pending',
      paymentMethod: 'cash',
      orderStatus: 'pending',
      notes,
    }], { session });

    // Clear cart
    cart.items = [];
    cart.totalItems = 0;
    cart.subtotal = 0;
    await cart.save({ session });

    await session.commitTransaction();
    session.endSession();

    try {
      const brand = await mongoose.model('Brand').findById(brandId);
      if (brand) {
        await emailService.sendEmail(
          brandId.toString(),
          order[0].customer.email,
          'orderConfirmation',
          { 
            order: order[0],
            brand: brand
          }
        );
        console.log(`✅ Order confirmation email sent to ${order[0].customer.email}`);
      }
    } catch (emailError) {
      console.error('❌ Failed to send order confirmation email:', emailError);
    }

    return res.status(201).json({
      status: 'success',
      message: 'Order placed successfully',
      data: {
        order: formatOrder(order[0]),
      }
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error('Place COD order error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to place order'
    });
  }
};

// ==================== GET USER ORDERS ====================
export const getUserOrders = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Find user by email (since userId in Order is not stored)
    const user = await mongoose.model('User').findById(userId);
    
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // Get user's orders
    const orders = await Order.find({ 
      'customer.email': user.email,
      brandId: req.brand?.id 
    })
      .sort({ createdAt: -1 })
      .limit(10);

    return res.status(200).json({
      status: 'success',
      data: {
        orders: orders.map(order => formatOrder(order)),
      }
    });

  } catch (error) {
    console.error('Get user orders error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch orders'
    });
  }
};

// ==================== GET ORDER BY ID ====================
export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;
    const { orderId } = (req as any).params;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    const user = await mongoose.model('User').findById(userId);
    
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    const order = await Order.findOne({ 
      _id: orderId,
      'customer.email': user.email,
      brandId: req.brand?.id 
    });

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      data: {
        order: formatOrder(order),
      }
    });

  } catch (error) {
    console.error('Get order by id error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch order'
    });
  }
};
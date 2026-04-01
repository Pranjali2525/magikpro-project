import {Request, Response } from 'express';
import mongoose from 'mongoose';
import Order from '../models/OrderModel';
import Product from '../models/ProductModel';

interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
    brand: string;
    email?: string;
  };
  brand?: {
    id: string;
    slug: string;
    name: string;
  };
}

// Helper to format order response
const formatOrder = (order: any) => ({
  id: order._id,
  orderNumber: order.orderNumber,
  customer: {
    name: order.customer.name,
    phone: order.customer.phone,
    email: order.customer.email,
    address: order.customer.address,
    city: order.customer.city,
    state: order.customer.state,
    pincode: order.customer.pincode,
  },
  items: order.items.map((item: any) => ({
    productId: item.productId,
    name: item.name,
    quantity: item.quantity,
    price: item.price,
    total: item.total,
    image: item.image || null, // You may want to add image to order items
  })),
  subtotal: order.subtotal,
  tax: order.tax || 0,
  shippingCost: order.shippingCost || 0,
  discount: order.discount || 0,
  totalAmount: order.totalAmount,
  paymentStatus: order.paymentStatus,
  paymentMethod: order.paymentMethod,
  orderStatus: order.orderStatus,
  trackingNumber: order.trackingNumber,
  notes: order.notes,
  createdAt: order.createdAt,
  updatedAt: order.updatedAt,
});

// ==================== GET USER ORDERS (BRAND SPECIFIC) ====================
export const getUserOrders = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brandId = req.brand?.id;
    const brandSlug = req.brand?.slug;

    if (!userId || !brandId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Pagination
    const page = parseInt((req as any).query.page as string) || 1;
    const limit = parseInt((req as any).query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // Get user email from database
    const User = mongoose.model('User');
    const user = await User.findById(userId);
    
    if (!user || !(user as any).email) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // Build query
    const query = {
      brandId,
      'customer.email': (user as any).email
    };

    // Get total count
    const total = await Order.countDocuments(query);

    // Get orders with pagination
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    // Get order statistics
    const stats = await Order.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 }
        }
      }
    ]);

    const statsMap = stats.reduce((acc: any, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {});

    return res.status(200).json({
      status: 'success',
      data: {
        orders: orders.map(order => formatOrder(order)),
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        },
        stats: {
          pending: statsMap.pending || 0,
          processing: statsMap.processing || 0,
          shipped: statsMap.shipped || 0,
          delivered: statsMap.delivered || 0,
          cancelled: statsMap.cancelled || 0,
          returned: statsMap.returned || 0,
          total: orders.length
        }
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

// ==================== GET SINGLE ORDER BY ID ====================
export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brandId = req.brand?.id;
    const brandSlug = req.brand?.slug;
    const { orderId } = (req as any).params;

    if (!userId || !brandId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Validate orderId
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid order ID'
      });
    }

    // Get user email
    const User = mongoose.model('User');
    const user = await User.findById(userId);
    
    if (!user || !(user as any).email) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // Find order
    const order = await Order.findOne({
      _id: orderId,
      brandId,
      'customer.email': (user as any).email
    }).lean();

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // Get product images for each item (optional - if you want current images)
    const productIds = order.items.map((item : any) => item.productId);
    const products = await Product.find({ _id: { $in: productIds } })
      .select('images')
      .lean();

    const productImageMap = products.reduce((map: any, product) => {
      map[product._id.toString()] = product.images?.[0] || null;
      return map;
    }, {});

    // Enhance items with images
    const enhancedItems = order.items.map((item : any) => ({
      ...item,
      image: productImageMap[item.productId.toString()] || null
    }));

    return res.status(200).json({
      status: 'success',
      data: {
        order: {
          ...formatOrder(order),
          items: enhancedItems
        }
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

// ==================== GET ORDER BY ORDER NUMBER ====================
export const getOrderByNumber = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const brandId = req.brand?.id;
    const brandSlug = req.brand?.slug;
    const { orderNumber } = (req as any).params;

    if (!userId || !brandId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Get user email
    const User = mongoose.model('User');
    const user = await User.findById(userId);
    
    if (!user || !(user as any).email) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // Find order by order number
    const order = await Order.findOne({
      orderNumber,
      brandId,
      'customer.email': (user as any).email
    }).lean();

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      data: {
        order: formatOrder(order)
      }
    });

  } catch (error) {
    console.error('Get order by number error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch order'
    });
  }
};

// ==================== CANCEL ORDER ====================
export const cancelOrder = async (req: AuthRequest, res: Response) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user?.id;
    const brandId = req.brand?.id;
    const brandSlug = req.brand?.slug;
    const { orderId } = (req as any).params;

    if (!userId || !brandId || !brandSlug) {
      await session.abortTransaction();
      session.endSession();
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized'
      });
    }

    // Validate orderId
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        status: 'error',
        message: 'Invalid order ID'
      });
    }

    // Get user email
    const User = mongoose.model('User');
    const user = await User.findById(userId);
    
    if (!user || !(user as any).email) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // Find order
    const order = await Order.findOne({
      _id: orderId,
      brandId,
      'customer.email': (user as any).email
    }).session(session);

    if (!order) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // Check if order can be cancelled
    const cancellableStatuses = ['pending', 'processing'];
    if (!cancellableStatuses.includes(order.orderStatus)) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        status: 'error',
        message: `Order cannot be cancelled as it is ${order.orderStatus}`
      });
    }

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: item.quantity } },
        { session }
      );
    }

    // Update order status
    order.orderStatus = 'cancelled';
    order.paymentStatus = order.paymentMethod === 'razorpay' ? 'refunded' : 'failed';
    await order.save({ session });

    await session.commitTransaction();
    session.endSession();

    return res.status(200).json({
      status: 'success',
      message: 'Order cancelled successfully',
      data: {
        order: formatOrder(order)
      }
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error('Cancel order error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to cancel order'
    });
  }
};

// ==================== TRACK ORDER ====================
export const trackOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { orderNumber } = (req as any).params;
    const brandSlug = req.headers['x-brand'] as string;

    if (!orderNumber) {
      return res.status(400).json({
        status: 'error',
        message: 'Order number is required'
      });
    }

     if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header (x-brand) is required'
      });
    }

    const Brand = mongoose.model('Brand');
    const brand = await Brand.findOne({ slug: brandSlug });

    if (!brand) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid brand'
      });
    }

    // Find order by order number (public tracking - no auth required)
    const order = await Order.findOne({ orderNumber, brandId: (brand as any)._id })
      .select('orderNumber orderStatus createdAt updatedAt trackingNumber')
      .lean();

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // Calculate estimated delivery (example: 5-7 days from order date)
    const orderDate = new Date(order.createdAt);
    const estimatedDelivery = new Date(orderDate);
    estimatedDelivery.setDate(orderDate.getDate() + 7);

    const statusHistory = [
      {
        status: 'pending',
        date: order.createdAt,
        completed: true,
        description: 'Order placed successfully'
      },
      {
        status: 'processing',
        date: order.updatedAt,
        completed: order.orderStatus !== 'pending',
        description: 'Order is being processed'
      },
      {
        status: 'shipped',
        date: null,
        completed: ['shipped', 'delivered'].includes(order.orderStatus),
        description: 'Order has been shipped'
      },
      {
        status: 'delivered',
        date: null,
        completed: order.orderStatus === 'delivered',
        description: 'Order delivered successfully'
      }
    ];

    return res.status(200).json({
      status: 'success',
      data: {
        orderNumber: order.orderNumber,
        currentStatus: order.orderStatus,
        estimatedDelivery,
        trackingNumber: order.trackingNumber,
        statusHistory
      }
    });

  } catch (error) {
    console.error('Track order error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to track order'
    });
  }
};
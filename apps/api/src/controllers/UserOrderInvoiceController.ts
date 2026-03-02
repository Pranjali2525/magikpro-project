import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Order from '../models/OrderModel';
import Brand from '../models/BrandModel';
import { InvoiceService } from '../services/invoice.service';

export const downloadInvoice = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const brandSlug = req.headers['x-brand'] as string;

    if (!orderId) {
      return res.status(400).json({
        status: 'error',
        message: 'Order ID is required'
      });
    }

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header is required'
      });
    }

    const brand = await Brand.findOne({ slug: brandSlug });
    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    // Find order
    const order = await Order.findById(orderId)
      .populate('brandId')
      .lean();

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // ✅ Convert both to string for comparison
    const orderBrandId = order.brandId._id?.toString() || order.brandId.toString();
    const requestBrandId = brand._id.toString();

    // console.log('Order Brand ID:', orderBrandId);
    // console.log('Request Brand ID:', requestBrandId);

    // Verify order belongs to this brand
    if (orderBrandId !== requestBrandId) {
      return res.status(403).json({
        status: 'error',
        message: 'Unauthorized access to this order'
      });
    }

    // Generate and send invoice
    await InvoiceService.generateInvoice(order, brand, res);

  } catch (error) {
    console.error('Invoice generation error:', error);
    
    // If headers haven't been sent yet
    if (!res.headersSent) {
      return res.status(500).json({
        status: 'error',
        message: 'Failed to generate invoice'
      });
    }
  }
};
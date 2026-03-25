// src/controllers/invoice.controller.ts
import { Request, Response } from "express";
import Invoice from "../models/Invoice.model";
import Order from "../models/OrderModel";

//  Calculation helper
const calculateTotals = (items: any[]) => {
  let subtotal = 0;
  let taxTotal = 0;
  let discountTotal = 0;

  const updatedItems = items.map((item) => {
    const base = item.price * item.quantity;
    const discount = item.discount || 0;

    const taxable = base - discount;
    const gstAmount = (taxable * item.gst) / 100;

    const cgst = gstAmount / 2;
    const sgst = gstAmount / 2;

    const total = taxable + gstAmount;

    subtotal += base;
    discountTotal += discount;
    taxTotal += gstAmount;

    return {
      ...item,
      cgst,
      sgst,
      igst: 0,
      total
    };
  });

  return {
    items: updatedItems,
    subtotal,
    taxTotal,
    discountTotal,
    grandTotal: subtotal - discountTotal + taxTotal
  };
};

//  CREATE Invoice
export const createInvoice = async (req: Request, res: Response) => {
  try {
    const { items, paymentMode, paidAmount = 0 } = req.body;

    const calc = calculateTotals(items);

    let paymentStatus: "UNPAID" | "PAID" | "PARTIAL" = "UNPAID";

    if (paidAmount === 0) paymentStatus = "UNPAID";
    else if (paidAmount >= calc.grandTotal) paymentStatus = "PAID";
    else paymentStatus = "PARTIAL";

    const dueAmount = calc.grandTotal - paidAmount;

    //  UNIQUE INVOICE NUMBER
    const generateInvoiceNumber = async () => {
      const last = await Invoice.findOne().sort({ createdAt: -1 });

      const year = new Date().getFullYear();

      if (!last) return `INV-${year}-001`;

      const lastNum = parseInt(last.invoiceNumber.split("-").pop() || "0");
      const next = String(lastNum + 1).padStart(3, "0");

      return `INV-${year}-${next}`;
    };

    let invoice;
    let attempts = 0;

    while (attempts < 5) {
      try {
        const invoiceNumber = await generateInvoiceNumber();

        invoice = await Invoice.create({
          ...req.body,
          ...calc,
          invoiceNumber,
          paymentMode,
          paymentStatus,
          paidAmount,
          dueAmount
        });

        break;
      } catch (err: any) {
        if (err.code === 11000) attempts++;
        else throw err;
      }
    }

    if (!invoice) {
      return res.status(500).json({
        success: false,
        message: "Invoice number generation failed"
      });
    }

    res.status(201).json({ success: true, data: invoice });

  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};
//  GET ALL
export const getInvoices = async (_req: Request, res: Response) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });

    res.json({ success: true, data: invoices });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};

//  GET ONE
export const getInvoiceById = async (req: Request, res: Response) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json({ success: true, data: invoice });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};

//  UPDATE
export const updateInvoice = async (req: Request, res: Response) => {
  try {
    const { items } = req.body;

    let updateData = { ...req.body };

    if (items) {
      const calc = calculateTotals(items);
      updateData = { ...updateData, ...calc };
    }

    const invoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ success: true, data: invoice });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};

//  DELETE
export const deleteInvoice = async (req: Request, res: Response) => {
  try {
    await Invoice.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};
export const generateInvoiceFromOrder = async (req: any, res: any) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Check if invoice already exists
    const existing = await Invoice.findOne({ orderId });
    if (existing) {
      return res.json({ success: true, data: existing });
    }

    const items = order.items.map((item: any) => {
      const base = item.price * item.quantity;
      const gst = 18;

      const gstAmount = (base * gst) / 100;

      return {
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        discount: 0,
        gst,
        cgst: gstAmount / 2,
        sgst: gstAmount / 2,
        igst: 0,
        total: base + gstAmount
      };
    });

    const subtotal = items.reduce(
      (sum: number, i: any) => sum + i.price * i.quantity,
      0
    );

    const taxTotal = items.reduce(
      (sum: number, i: any) => sum + i.cgst + i.sgst,
      0
    );

    const grandTotal = subtotal + taxTotal;

    const generateInvoiceNumber = async () => {
      const last = await Invoice.findOne().sort({ createdAt: -1 });
      const year = new Date().getFullYear();

      if (!last) return `INV-${year}-001`;

      const lastNum = parseInt(last.invoiceNumber.split("-").pop() || "0");
      const next = String(lastNum + 1).padStart(3, "0");

      return `INV-${year}-${next}`;
    };

    let invoice;
    let attempts = 0;

    while (attempts < 5) {
      try {
        const invoiceNumber = await generateInvoiceNumber();

        invoice = await Invoice.create({
          type: "ORDER",
          orderId: order._id,
          invoiceNumber, 
          customer: {
            name: order.customer.name,
            phone: order.customer.phone,
            email: order.customer.email, 
            address: order.customer.address
          },
          items,
          subtotal,
          taxTotal,
          discountTotal: 0,
          grandTotal,
          paymentMode: "CASH",
          paymentStatus: "UNPAID",
          paidAmount: 0,
          dueAmount: grandTotal
        });

        break;
      } catch (err: any) {
        if (err.code === 11000) attempts++;
        else throw err;
      }
    }

    if (!invoice) {
      return res.status(500).json({
        success: false,
        message: "Invoice number generation failed"
      });
    }

    res.json({ success: true, data: invoice });

  } catch (error) {
    console.error("INVOICE ERROR:", error);

    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : error
    });
  }
};
import PDFDocument from 'pdfkit';
import { Response } from 'express';
import Brand from '../models/BrandModel';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface Order {
  orderNumber: string;
  createdAt: Date;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
}

export class InvoiceService {
  static async generateInvoice(order: Order, brand: any, res: Response) {
    return new Promise((resolve, reject) => {
      try {
        // Create PDF document
        const doc = new PDFDocument({
          size: 'A4',
          margin: 50,
          info: {
            Title: `Invoice-${order.orderNumber}`,
            Author: brand.name,
            Subject: `Order Invoice ${order.orderNumber}`,
            Keywords: 'invoice, order',
            CreationDate: new Date()
          }
        });

        // Set response headers
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `inline; filename=invoice-${order.orderNumber}.pdf`);

        // Pipe PDF to response
        doc.pipe(res);

        // Set default font
        doc.font('Helvetica');

        // Generate PDF sections
        this.addHeader(doc, brand);
        this.addInvoiceTitle(doc, order, brand);
        this.addCustomerInfo(doc, order);
        this.addItemsTable(doc, order);
        this.addSummary(doc, order, brand);
        this.addFooter(doc, brand);

        // Finalize PDF
        doc.end();
        resolve(true);
      } catch (error) {
        reject(error);
      }
    });
  }

  private static addHeader(doc: PDFKit.PDFDocument, brand: any) {
    // Brand Logo/Name
    doc.fontSize(20)
       .font('Helvetica-Bold')
       .fillColor(brand.primaryColor || '#333333')
       .text(brand.name, 50, 50);

    // Invoice label
    doc.fontSize(12)
       .font('Helvetica')
       .fillColor('#666666')
       .text('TAX INVOICE', 450, 50, { align: 'right' });

    // Brand Address
    if (brand.address) {
      doc.fontSize(8)
         .fillColor('#999999')
         .text(brand.address, 50, 80, { width: 200 });
    }

    // Horizontal line
    doc.moveTo(50, 110)
       .lineTo(550, 110)
       .strokeColor('#CCCCCC')
       .stroke();
  }

  private static addInvoiceTitle(doc: PDFKit.PDFDocument, order: Order, brand: any) {
    doc.fontSize(10)
       .fillColor('#333333')
       .text('Invoice Number:', 50, 130)
       .font('Helvetica-Bold')
       .text(`INV-${order.orderNumber}`, 150, 130)
       .font('Helvetica')
       .text('Order Date:', 50, 150)
       .font('Helvetica-Bold')
       .text(new Date(order.createdAt).toLocaleDateString('en-IN'), 150, 150)
       .font('Helvetica')
       .text('Payment Method:', 350, 130)
       .font('Helvetica-Bold')
       .text(order.paymentMethod.toUpperCase(), 450, 130)
       .font('Helvetica')
       .text('Payment Status:', 350, 150)
       .font('Helvetica-Bold')
       .fillColor(order.paymentStatus === 'paid' ? '#10b981' : '#f59e0b')
       .text(order.paymentStatus.toUpperCase(), 450, 150);
  }

  private static addCustomerInfo(doc: PDFKit.PDFDocument, order: Order) {
    doc.fillColor('#333333')
       .fontSize(12)
       .font('Helvetica-Bold')
       .text('Bill To:', 50, 200);

    doc.fontSize(10)
       .font('Helvetica')
       .text(order.customer.name, 50, 220)
       .text(order.customer.email, 50, 235)
       .text(`Phone: ${order.customer.phone}`, 50, 250);

    // Shipping Address
    const address = [
      order.customer.address,
      order.customer.city,
      order.customer.state,
      order.customer.pincode
    ].filter(Boolean).join(', ');

    doc.text('Shipping Address:', 300, 200)
       .font('Helvetica-Bold')
       .text(address, 300, 220, { width: 250, align: 'left' });
  }

  private static addItemsTable(doc: PDFKit.PDFDocument, order: Order) {
    const tableTop = 300;
    const columnPositions = {
      item: 50,
      qty: 350,
      price: 420,
      total: 500
    };

    // Table Header
    doc.fontSize(10)
       .font('Helvetica-Bold')
       .fillColor('#333333')
       .text('Item', columnPositions.item, tableTop)
       .text('Qty', columnPositions.qty, tableTop)
       .text('Price', columnPositions.price, tableTop)
       .text('Total', columnPositions.total, tableTop);

    // Header underline
    doc.moveTo(50, tableTop + 15)
       .lineTo(550, tableTop + 15)
       .strokeColor('#CCCCCC')
       .stroke();

    // Items
    let y = tableTop + 30;
    doc.font('Helvetica').fontSize(9);

    order.items.forEach((item, index) => {
      // Check if we need a new page
      if (y > 700) {
        doc.addPage();
        y = 50;
      }

      doc.text(item.name, columnPositions.item, y, { width: 280 })
         .text(item.quantity.toString(), columnPositions.qty, y)
         .text(`₹${item.price}`, columnPositions.price, y)
         .text(`₹${item.total}`, columnPositions.total, y);

      y += 20;
    });

    // Store the y position for summary
    (doc as any).summaryY = y + 10;
  }

  private static addSummary(doc: PDFKit.PDFDocument, order: Order, brand: any) {
    const y = (doc as any).summaryY || 500;
    const x = 350;

    doc.font('Helvetica')
       .fontSize(10);

    // Subtotal
    doc.text('Subtotal:', x, y)
       .font('Helvetica-Bold')
       .text(`₹${order.subtotal}`, 500, y, { align: 'right' });

    // Tax
    doc.font('Helvetica')
       .text('Tax (18% GST):', x, y + 20)
       .font('Helvetica-Bold')
       .text(`₹${order.tax}`, 500, y + 20, { align: 'right' });

    // Shipping
    doc.font('Helvetica')
       .text('Shipping:', x, y + 40)
       .font('Helvetica-Bold')
       .text(order.shippingCost === 0 ? 'Free' : `₹${order.shippingCost}`, 500, y + 40, { align: 'right' });

    // Discount
    if (order.discount > 0) {
      doc.font('Helvetica')
         .text('Discount:', x, y + 60)
         .font('Helvetica-Bold')
         .fillColor('#10b981')
         .text(`-₹${order.discount}`, 500, y + 60, { align: 'right' });
    }

    // Total
    const totalY = order.discount > 0 ? y + 90 : y + 70;
    doc.moveTo(350, totalY - 5)
       .lineTo(550, totalY - 5)
       .strokeColor('#CCCCCC')
       .stroke();

    doc.font('Helvetica-Bold')
       .fontSize(12)
       .fillColor(brand.primaryColor || '#333333')
       .text('Total Amount:', x, totalY)
       .text(`₹${order.totalAmount}`, 500, totalY, { align: 'right' });

    // Amount in words (optional)
    doc.fontSize(8)
       .fillColor('#666666')
       .text('This is a computer generated invoice.', 50, 750, { align: 'center' });
  }

  private static addFooter(doc: PDFKit.PDFDocument, brand: any) {
    doc.fontSize(8)
       .fillColor('#999999')
       .text(
         `${brand.name} | ${brand.email || ''} | ${brand.phone || ''}`,
         50,
         780,
         { align: 'center', width: 500 }
       );
  }
}
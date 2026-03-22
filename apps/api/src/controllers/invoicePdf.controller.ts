import PDFDocument from "pdfkit";
import InvoiceModel from "../models/Invoice.model";

export const downloadInvoicePDF = async (req: any, res: any) => {
  try {
    const invoice = await InvoiceModel.findById(req.params.id);
    if (!invoice) return res.status(404).send("Not found");

    const doc = new PDFDocument({ size: "A4", margin: 40 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `inline; filename=invoice-${invoice.invoiceNumber}.pdf`
    );

    doc.pipe(res);

    // ===== CALL ALL SECTIONS =====
    addHeader(doc);
    addInvoiceInfo(doc, invoice);
    addCustomer(doc, invoice);
    addTable(doc, invoice);
    addTotals(doc, invoice);
    addFooter(doc);

    doc.end();
  } catch (error) {
    console.error("PDF ERROR:", error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : error,
    });
  }
};

// ================= HEADER =================
function addHeader(doc: PDFKit.PDFDocument) {
  doc.fontSize(22).font("Helvetica-Bold").fillColor("#111")
    .text("MAGIKPRO", 40, 40);

  doc.fontSize(10).font("Helvetica").fillColor("#555")
    .text("Bhopal, India", 40, 65)
    .text("support@magikpro.com", 40, 80);

  doc.fontSize(18).fillColor("#000")
    .text("TAX INVOICE", 0, 50, { align: "right" });

  doc.moveTo(40, 105).lineTo(560, 105).stroke("#ddd");
}

// ================= INVOICE INFO =================
function addInvoiceInfo(doc: PDFKit.PDFDocument, invoice: any) {
  doc.fontSize(10).fillColor("#000");

  doc.text(`Invoice No: ${invoice.invoiceNumber}`, 40, 120);
  doc.text(
    `Date: ${new Date(invoice.createdAt).toDateString()}`,
    40,
    135
  );
}

// ================= CUSTOMER =================
function addCustomer(doc: PDFKit.PDFDocument, invoice: any) {
  doc.text("Bill To:", 350, 120);

  doc.font("Helvetica-Bold")
    .text(invoice.customer.name, 350, 135);

  doc.font("Helvetica")
    .text(invoice.customer.phone, 350, 150);

  doc.text(invoice.customer.address || "-", 350, 165, {
    width: 180, // wrap fix
  });
}

// ================= TABLE =================
function addTable(doc: PDFKit.PDFDocument, invoice: any) {
  const tableTop = 200;

  doc.rect(40, tableTop, 520, 25).fill("#f3f4f6");

  doc.fillColor("#000").font("Helvetica-Bold").fontSize(10);

  doc.text("S.No", 45, tableTop + 7);
  doc.text("Item", 85, tableTop + 7);
  doc.text("Qty", 300, tableTop + 7);
  doc.text("Price", 340, tableTop + 7);
  doc.text("GST", 410, tableTop + 7);
  doc.text("Total", 470, tableTop + 7);

  let y = tableTop + 35;

  doc.font("Helvetica").fontSize(10);

  invoice.items.forEach((item: any, i: number) => {
    // PAGE BREAK
    if (y > 720) {
      doc.addPage();
      y = 50;
    }

    const itemY = y;

    doc.text(String(i + 1), 45, itemY);

    doc.text(item.name, 85, itemY, {
      width: 200,
    });

    doc.text(String(item.quantity), 300, itemY);
    doc.text(`Rs. ${item.price.toFixed(2)}`, 340, itemY);
    doc.text(`${item.gst}%`, 410, itemY);
    doc.text(`Rs. ${item.total.toFixed(2)}`, 470, itemY);

    const itemHeight = doc.heightOfString(item.name, {
      width: 200,
    });

    y += Math.max(itemHeight, 20) + 8;

    doc.moveTo(40, y - 5).lineTo(560, y - 5).stroke("#eee");
  });

  (doc as any).finalY = y;
}

// ================= TOTAL =================
function addTotals(doc: PDFKit.PDFDocument, invoice: any) {
  const y = (doc as any).finalY + 20;

  doc.rect(330, y, 230, 90).stroke("#e5e7eb");

  doc.fontSize(10).font("Helvetica");

  doc.text(`Subtotal: Rs. ${invoice.subtotal.toFixed(2)}`, 340, y + 10);

  doc.text(`GST: Rs. ${invoice.taxTotal.toFixed(2)}`, 340, y + 30);

  doc.font("Helvetica-Bold").fontSize(12)
    .text(
      `Grand Total: Rs. ${invoice.grandTotal.toFixed(2)}`,
      340,
      y + 55
    );
}

// ================= FOOTER =================
function addFooter(doc: PDFKit.PDFDocument) {
  doc.fontSize(10).fillColor("gray")
    .text("Thank you for your business!", 0, doc.page.height - 40, {
      align: "center",
    });
}
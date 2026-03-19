import { Request, Response } from "express";
import mongoose from "mongoose";
const { Parser } = require("json2csv");
import Order from "../models/OrderModel";
import Brand from "../models/BrandModel";


export const exportSalesCSV = async (req: Request, res: Response) => {
    try {

        let brandId = (req as any).user?.brandId;
        const userBrandSlug = (req as any).user?.brand;
        const userRole = (req as any).user?.role;



        // If still no brandId but we have a brand slug, find the brandId
        if (!brandId && userBrandSlug) {
            const brand = await Brand.findOne({ slug: userBrandSlug });
            if (brand) {
                brandId = brand._id;
            }
        }

        if (!brandId || !mongoose.Types.ObjectId.isValid(brandId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid or missing brandId"
            });
        }

        //Date range (default = last 1 month)
        const { startDate, endDate } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        //Aggregation
        const salesData = await Order.aggregate([
            {
                $match: {
                    brandId: new mongoose.Types.ObjectId(brandId),
                    paymentStatus: "paid",
                    createdAt: { $gte: start, $lte: end }
                }
            },
            { $unwind: "$items" },

            {
                $project: {
                    orderNumber: 1,
                    date: "$createdAt",

                    customerName: "$customer.name",
                    state: "$customer.state",

                    productName: "$items.name",
                    quantity: "$items.quantity",
                    unitPrice: "$items.price",
                    lineTotal: "$items.total",

                    subtotal: 1,
                    tax: 1,
                    shipping: "$shippingCost",
                    discount: 1,
                    totalAmount: 1,

                    paymentMethod: 1
                }
            },

            { $sort: { date: -1 } }
        ]);

        if (!salesData.length) {
            return res.status(404).json({
                success: false,
                message: "No sales data found for selected period"
            });
        }

        //CSV Fields
        const fields = [
            { label: "Order Number", value: "orderNumber" },
            { label: "Date", value: (row: any) => new Date(row.date).toLocaleDateString() },
            { label: "Customer Name", value: "customerName" },
            { label: "State", value: "state" },

            { label: "Product Name", value: "productName" },
            { label: "Quantity", value: "quantity" },
            { label: "Unit Price", value: "unitPrice" },
            { label: "Line Total", value: "lineTotal" },

            { label: "Subtotal", value: "subtotal" },
            { label: "Tax", value: "tax" },
            { label: "Shipping", value: "shipping" },
            { label: "Discount", value: "discount" },
            { label: "Total Amount", value: "totalAmount" },

            { label: "Payment Method", value: "paymentMethod" }
        ];

        const parser = new Parser({ fields });
        const csv = parser.parse(salesData);

        // 📥 Response headers
        res.header("Content-Type", "text/csv");
        res.attachment(`sales-report-${Date.now()}.csv`);

        return res.send(csv);

    } catch (error) {
        console.error("Export sales CSV error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to export sales report"
        });
    }
};

export const exportOrdersCSV = async (req: Request, res: Response) => {
    try {
        let brandId = (req as any).user?.brandId;
        const userBrandSlug = (req as any).user?.brand;

        if (!brandId && userBrandSlug) {
            const brand = await Brand.findOne({ slug: userBrandSlug }).select("_id");
            if (brand) brandId = brand._id;
        }

        if (!brandId || !mongoose.Types.ObjectId.isValid(brandId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid or missing brandId"
            });
        }

        // date filter
        const { startDate, endDate } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const orders = await Order.find({
            brandId,
            createdAt: { $gte: start, $lte: end }
        })
            .sort({ createdAt: -1 })
            .lean();

        if (!orders.length) {
            return res.status(200).send("No data available");
        }

        // transform data
        const formatted = orders.map((order: any) => ({
            orderNumber: order.orderNumber,
            date: new Date(order.createdAt).toISOString().split("T")[0],

            customerName: order.customer?.name,
            email: order.customer?.email,
            phone: order.customer?.phone,
            state: order.customer?.state,

            totalItems: order.items?.length || 0,

            subtotal: order.subtotal,
            tax: order.tax,
            shipping: order.shippingCost,
            discount: order.discount,
            totalAmount: order.totalAmount,

            paymentMethod: order.paymentMethod,
            paymentStatus: order.paymentStatus,
            orderStatus: order.status
        }));

        const fields = [
            { label: "Order Number", value: "orderNumber" },
            { label: "Date", value: "date" },

            { label: "Customer Name", value: "customerName" },
            { label: "Email", value: "email" },
            { label: "Phone", value: "phone" },
            { label: "State", value: "state" },

            { label: "Total Items", value: "totalItems" },

            { label: "Subtotal", value: "subtotal" },
            { label: "Tax", value: "tax" },
            { label: "Shipping", value: "shipping" },
            { label: "Discount", value: "discount" },
            { label: "Total Amount", value: "totalAmount" },

            { label: "Payment Method", value: "paymentMethod" },
            { label: "Payment Status", value: "paymentStatus" },
            { label: "Order Status", value: "orderStatus" }
        ];

        const parser = new Parser({ fields });
        const csv = parser.parse(formatted);

        res.header("Content-Type", "text/csv");
        res.attachment(`orders-report-${Date.now()}.csv`);

        return res.send(csv);

    } catch (error) {
        console.error("Export orders CSV error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to export orders report"
        });
    }
};

export const exportCustomersCSV = async (req: Request, res: Response) => {
    try {
        let brandId = (req as any).user?.brandId;
        const userBrandSlug = (req as any).user?.brand;

        if (!brandId && userBrandSlug) {
            const brand = await Brand.findOne({ slug: userBrandSlug }).select("_id");
            if (brand) brandId = brand._id;
        }

        if (!brandId || !mongoose.Types.ObjectId.isValid(brandId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid or missing brandId"
            });
        }

        // date filter
        const { startDate, endDate } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const customers = await Order.aggregate([
            {
                $match: {
                    brandId: new mongoose.Types.ObjectId(brandId),
                    createdAt: { $gte: start, $lte: end },
                    paymentStatus: "paid"
                }
            },

            {
                $group: {
                    _id: "$customer.email",

                    customerName: { $first: "$customer.name" },
                    email: { $first: "$customer.email" },
                    phone: { $first: "$customer.phone" },
                    state: { $first: "$customer.state" },

                    totalOrders: { $sum: 1 },
                    totalSpend: { $sum: "$totalAmount" },

                    lastOrderDate: { $max: "$createdAt" }
                }
            },

            {
                $project: {
                    _id: 0,
                    customerName: 1,
                    email: 1,
                    phone: 1,
                    state: 1,
                    totalOrders: 1,
                    totalSpend: 1,
                    avgOrderValue: {
                        $divide: ["$totalSpend", "$totalOrders"]
                    },
                    lastOrderDate: 1
                }
            },

            { $sort: { totalSpend: -1 } }
        ]);

        if (!customers.length) {
            return res.status(200).send("No data available");
        }

        const fields = [
            { label: "Customer Name", value: "customerName" },
            { label: "Email", value: "email" },
            { label: "Phone", value: "phone" },
            { label: "State", value: "state" },

            { label: "Total Orders", value: "totalOrders" },
            { label: "Total Spend", value: "totalSpend" },
            { label: "Avg Order Value", value: "avgOrderValue" },

            {
                label: "Last Order Date",
                value: (row: any) =>
                    new Date(row.lastOrderDate).toISOString().split("T")[0]
            }
        ];

        const parser = new Parser({ fields });
        const csv = parser.parse(customers);

        res.header("Content-Type", "text/csv");
        res.attachment(`customers-report-${Date.now()}.csv`);

        return res.send(csv);

    } catch (error) {
        console.error("Export customers CSV error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to export customers report"
        });
    }
};
import { Request, Response } from "express";
import mongoose from "mongoose";
const { Parser } = require("json2csv");
import Order from "../models/OrderModel";
import Brand from "../models/BrandModel";

const getBrandFilter = (req: Request) => {
    const brandId = req.query.brandId as string;
    const filter: any = {};

    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
        filter.brandId = new mongoose.Types.ObjectId(brandId);
    }

    return filter;
};

export const exportSalesCSV = async (req: Request, res: Response) => {
    try {
        const brandFilter = getBrandFilter(req);

        const { startDate, endDate } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const salesData = await Order.aggregate([
            {
                $match: {
                    ...brandFilter,
                    paymentStatus: "paid",
                    createdAt: { $gte: start, $lte: end }
                }
            },
            {
                $project: {
                    orderNumber: 1,
                    date: "$createdAt",
                    customerName: "$customer.name",
                    state: "$customer.state",
                    totalItems: { $size: "$items" },
                    products: {
                        $reduce: {
                            input: "$items",
                            initialValue: "",
                            in: {
                                $concat: [
                                    "$$value",
                                    { $cond: [{ $eq: ["$$value", ""] }, "", ", "] },
                                    "$$this.name"
                                ]
                            }
                        }
                    },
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

        const parser = new Parser({ fields: Object.keys(salesData[0] || {}) });
        const csv = parser.parse(salesData);

        res.header("Content-Type", "text/csv");
        res.attachment(`sales-report.csv`);
        return res.send(csv);

    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false });
    }
};

export const exportOrdersCSV = async (req: Request, res: Response) => {
    try {
        const brandFilter = getBrandFilter(req);

        const { startDate, endDate } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const orders = await Order.find({
            ...brandFilter,
            createdAt: { $gte: start, $lte: end }
        })
            .sort({ createdAt: -1 })
            .lean();

        const parser = new Parser({ fields: Object.keys(orders[0] || {}) });
        const csv = parser.parse(orders);

        res.header("Content-Type", "text/csv");
        res.attachment(`orders-report.csv`);
        return res.send(csv);

    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false });
    }
};

export const exportCustomersCSV = async (req: Request, res: Response) => {
    try {
        const brandFilter = getBrandFilter(req);

        const { startDate, endDate } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const customers = await Order.aggregate([
            {
                $match: {
                    ...brandFilter,
                    paymentStatus: "paid",
                    createdAt: { $gte: start, $lte: end }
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
                    avgOrderValue: { $divide: ["$totalSpend", "$totalOrders"] },
                    lastOrderDate: 1
                }
            }
        ]);

        const parser = new Parser({ fields: Object.keys(customers[0] || {}) });
        const csv = parser.parse(customers);

        res.header("Content-Type", "text/csv");
        res.attachment(`customers-report.csv`);
        return res.send(csv);

    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false });
    }
};
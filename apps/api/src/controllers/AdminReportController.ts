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
                $lookup: {
                    from: "brands",
                    localField: "brandId",
                    foreignField: "_id",
                    as: "brand"
                }
            },
            {
                $unwind: "$brand"
            },

            {
                $project: {
                    orderNumber: 1,

                    brandName: "$brand.name",

                    date: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$createdAt"
                        }
                    },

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
                    paymentMethod: 1,
                    createdAt: 1,
                }
            },

            { $sort: { createdAt: -1 } }
        ]);

        const fields = [
            { label: "Invoice No", value: "orderNumber" },
            { label: "Brand", value: "brandName" },
            { label: "Date", value: "date" },
            { label: "Customer Name", value: "customerName" },
            { label: "State", value: "state" },

            { label: "Taxable Value", value: "subtotal" },
            { label: "Tax Amount", value: "tax" },
            { label: "Shipping Charges", value: "shipping" },
            { label: "Discount", value: "discount" },

            { label: "Total Amount", value: "totalAmount" },
            { label: "Payment Mode", value: "paymentMethod" },

            { label: "Products", value: "products" }
        ];

        const parser = new Parser({ fields });
        const csv = parser.parse(salesData);

        res.header("Content-Type", "text/csv");
        res.attachment(`sales-report.csv`);
        const BOM = "\uFEFF";
        return res.send(BOM + csv);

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

        const orders = await Order.aggregate([
            {
                $match: {
                    ...brandFilter,
                    createdAt: { $gte: start, $lte: end }
                }
            },

            {
                $lookup: {
                    from: "brands",
                    localField: "brandId",
                    foreignField: "_id",
                    as: "brand"
                }
            },
            { $unwind: "$brand" },

            {
                $project: {
                    orderNumber: 1,

                    date: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$createdAt"
                        }
                    },

                    brandName: "$brand.name",

                    customerName: "$customer.name",
                    phone: "$customer.phone",
                    email: "$customer.email",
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

                    paymentMethod: 1,
                    paymentStatus: 1,
                    orderStatus: 1,
                    createdAt: 1
                }
            },

            { $sort: { createdAt: -1 } }
        ]);

        const fields = [
            { label: "Order No", value: "orderNumber" },
            { label: "Date", value: "date" },
            { label: "Brand", value: "brandName" },

            { label: "Customer Name", value: "customerName" },
            { label: "Phone", value: "phone" },
            { label: "Email", value: "email" },
            { label: "State", value: "state" },

            { label: "Products", value: "products" },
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
        const csv = parser.parse(orders);

        res.header("Content-Type", "text/csv");
        res.attachment(`orders-report.csv`);

        const BOM = "\uFEFF";
        return res.send(BOM + csv);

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
                    lastOrderDate: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$lastOrderDate"
                        }
                    }
                }
            },
            { $sort: { lastOrderDate: -1 } }
        ]);

        const parser = new Parser({ fields: Object.keys(customers[0] || {}) });
        const csv = parser.parse(customers);

        res.header("Content-Type", "text/csv");
        res.attachment(`customers-report.csv`);
        const BOM = "\uFEFF";
        return res.send(BOM + csv);

    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false });
    }
};

export const getSalesReportTable = async (req: Request, res: Response) => {
    try {
        const brandFilter = getBrandFilter(req);

        const { startDate, endDate, page = 1, limit = 10 } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const skip = (Number(page) - 1) * Number(limit);

        const [data, total] = await Promise.all([
            Order.aggregate([
                {
                    $match: {
                        ...brandFilter,
                        paymentStatus: "paid",
                        createdAt: { $gte: start, $lte: end }
                    }
                },
                {
                    $lookup: {
                        from: "brands",
                        localField: "brandId",
                        foreignField: "_id",
                        as: "brand"
                    }
                },
                { $unwind: "$brand" },
                {
                    $project: {
                        orderNumber: 1,
                        brandName: "$brand.name",
                        date: {
                            $dateToString: {
                                format: "%Y-%m-%d",
                                date: "$createdAt"
                            }
                        },
                        customerName: "$customer.name",
                        totalAmount: 1,
                        paymentMethod: 1,
                        createdAt: 1,
                    }
                },
                { $sort: { createdAt: -1 } },
                { $skip: skip },
                { $limit: Number(limit) }
            ]),
            Order.countDocuments({
                ...brandFilter,
                paymentStatus: "paid",
                createdAt: { $gte: start, $lte: end }
            })
        ]);

        res.json({
            success: true,
            data,
            pagination: {
                page: Number(page),
                limit: Number(limit),
                total
            }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false });
    }
};

export const getOrdersReportTable = async (req: Request, res: Response) => {
    try {
        const brandFilter = getBrandFilter(req);

        const { startDate, endDate, page = 1, limit = 10 } = req.query;

        const end = endDate ? new Date(endDate as string) : new Date();
        const start = startDate
            ? new Date(startDate as string)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const skip = (Number(page) - 1) * Number(limit);

        const data = await Order.aggregate([
            {
                $match: {
                    ...brandFilter,
                    createdAt: { $gte: start, $lte: end }
                }
            },

            {
                $lookup: {
                    from: "brands",
                    localField: "brandId",
                    foreignField: "_id",
                    as: "brand"
                }
            },
            { $unwind: "$brand" },

            {
                $project: {
                    orderNumber: 1,

                    date: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$createdAt"
                        }
                    },

                    brandName: "$brand.name",

                    customerName: "$customer.name",
                    state: "$customer.state",

                    totalAmount: 1,
                    paymentMethod: 1,
                    paymentStatus: 1,
                    orderStatus: 1,

                    createdAt: 1
                }
            },

            { $sort: { createdAt: -1 } },

            { $skip: skip },
            { $limit: Number(limit) }
        ]);

        const total = await Order.countDocuments({
            ...brandFilter,
            createdAt: { $gte: start, $lte: end }
        });

        return res.json({
            success: true,
            data,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit)
            }
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false });
    }
};

export const getCustomersReportTable = async (req: Request, res: Response) => {
    try {
        const brandFilter = getBrandFilter(req);
        const { startDate, endDate, page = 1, limit = 10 } = req.query as any;

        const end = endDate ? new Date(endDate) : new Date();
        const start = startDate
            ? new Date(startDate)
            : new Date(new Date().setMonth(end.getMonth() - 1));

        const skip = (Number(page) - 1) * Number(limit);

        const pipeline: any[] = [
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
                    avgOrderValue: {
                        $round: [{ $divide: ["$totalSpend", "$totalOrders"] }, 2]
                    },
                    lastOrderDate: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$lastOrderDate"
                        }
                    }
                }
            },

            { $sort: { lastOrderDate: -1 } }
        ];

        const data = await Order.aggregate([
            ...pipeline,
            { $skip: skip },
            { $limit: Number(limit) }
        ]);

        const totalAgg = await Order.aggregate([
            ...pipeline,
            { $count: "total" }
        ]);

        const total = totalAgg[0]?.total || 0;

        return res.json({
            success: true,
            data,
            pagination: {
                total,
                page: Number(page),
                pages: Math.ceil(total / Number(limit))
            }
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false });
    }
};
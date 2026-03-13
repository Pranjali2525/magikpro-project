import Order from "../models/OrderModel";
import mongoose from "mongoose";

export const getTopProducts = async (limit = 5, brandId?: string) => {

    const pipeline: any[] = [
        { $match: { brandId: new mongoose.Types.ObjectId(brandId) } },

        { $unwind: "$items" },

        {
            $group: {
                _id: "$items.productId",
                name: { $first: "$items.name" },
                totalSold: { $sum: "$items.quantity" },
                revenue: { $sum: "$items.total" }
            }
        },

        { $sort: { totalSold: -1 } },

        { $limit: limit },

        {
            $lookup: {
                from: "products",
                localField: "_id",
                foreignField: "_id",
                as: "product"
            }
        },

        { $unwind: "$product" },

        // remove analytics fields
        {
            $project: {
                _id: 1,
                name: 1,
                product: 1
            }
        }
    ];

    return Order.aggregate(pipeline);
};
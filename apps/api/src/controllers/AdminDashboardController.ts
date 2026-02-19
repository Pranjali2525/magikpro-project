// backend/src/controllers/admin/dashboard.controller.ts
import { Request, Response } from "express";
import Order from "../models/OrderModel";
import Product from "../models/ProductModel";
import User from "../models/UsersModel";
import Blog from "../models/BlogModel";
import Brand from "../models/BrandModel";
import mongoose from "mongoose";

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const { brand } = req.query;

    // Run all queries in parallel
    const [
      orderStats,
      productStats,
      userStats,
      blogStats,
      recentOrders,
      recentUsers,
      topProducts,
      revenueByBrand,
      orderStatusStats
    ] = await Promise.all([
      // Order statistics
      Order.aggregate([
        {
          $facet: {
            totals: [
              {
                $group: {
                  _id: null,
                  totalOrders: { $sum: 1 },
                  totalRevenue: { $sum: "$totalAmount" },
                  averageOrderValue: { $avg: "$totalAmount" },
                  pendingOrders: {
                    $sum: { $cond: [{ $eq: ["$orderStatus", "pending"] }, 1, 0] }
                  },
                  deliveredOrders: {
                    $sum: { $cond: [{ $eq: ["$orderStatus", "delivered"] }, 1, 0] }
                  }
                }
              }
            ],
            byBrand: [
              {
                $group: {
                  _id: "$brandId",
                  count: { $sum: 1 },
                  revenue: { $sum: "$totalAmount" }
                }
              },
              {
                $lookup: {
                  from: "brands",
                  localField: "_id",
                  foreignField: "_id",
                  as: "brand"
                }
              },
              { $unwind: { path: "$brand", preserveNullAndEmptyArrays: true } }
            ]
          }
        }
      ]),

      // Product statistics
      Product.aggregate([
        {
          $facet: {
            totals: [
              {
                $group: {
                  _id: null,
                  totalProducts: { $sum: 1 },
                  totalStock: { $sum: "$stock" },
                  averagePrice: { $avg: "$price" },
                  outOfStock: {
                    $sum: { $cond: [{ $eq: ["$stock", 0] }, 1, 0] }
                  }
                }
              }
            ],
            byBrand: [
              {
                $group: {
                  _id: "$brandId",
                  count: { $sum: 1 }
                }
              }
            ]
          }
        }
      ]),

      // User statistics
      User.aggregate([
        {
          $match: { role: "customer" }
        },
        {
          $facet: {
            totals: [
              {
                $group: {
                  _id: null,
                  totalUsers: { $sum: 1 },
                  activeUsers: {
                    $sum: { $cond: ["$isActive", 1, 0] }
                  }
                }
              }
            ],
            newThisMonth: [
              {
                $match: {
                  createdAt: {
                    $gte: new Date(new Date().setDate(1))
                  }
                }
              },
              {
                $count: "count"
              }
            ],
            byBrand: [
              {
                $group: {
                  _id: "$brand",
                  count: { $sum: 1 }
                }
              }
            ]
          }
        }
      ]),

      // Blog statistics
      Blog.aggregate([
        {
          $facet: {
            totals: [
              {
                $group: {
                  _id: null,
                  totalBlogs: { $sum: 1 }
                }
              }
            ],
            byBrand: [
              {
                $group: {
                  _id: "$brandId",
                  count: { $sum: 1 }
                }
              }
            ]
          }
        }
      ]),

      // Recent orders
      Order.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("brandId", "name slug logo")
        .select("orderNumber totalAmount orderStatus paymentStatus createdAt customer.name")
        .lean(),

      // Recent users
      User.find({ role: "customer" })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email brand isActive createdAt")
        .lean(),

      // Top products
      Order.aggregate([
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
        { $limit: 5 },
        {
          $lookup: {
            from: "products",
            localField: "_id",
            foreignField: "_id",
            as: "product"
          }
        },
        { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } }
      ]),

      // Revenue by brand
      Order.aggregate([
        {
          $group: {
            _id: "$brandId",
            revenue: { $sum: "$totalAmount" },
            orders: { $sum: 1 }
          }
        },
        {
          $lookup: {
            from: "brands",
            localField: "_id",
            foreignField: "_id",
            as: "brand"
          }
        },
        { $unwind: { path: "$brand", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            brandName: "$brand.name",
            brandLogo: "$brand.logo",
            revenue: 1,
            orders: 1
          }
        }
      ]),

      // Order status breakdown
      Order.aggregate([
        {
          $group: {
            _id: "$orderStatus",
            count: { $sum: 1 },
            revenue: { $sum: "$totalAmount" }
          }
        }
      ])
    ]);

    // Safely extract data with fallbacks
    const dashboardData = {
      success: true,
      data: {
        summary: {
          orders: {
            total: orderStats[0]?.totals?.[0]?.totalOrders || 0,
            pending: orderStats[0]?.totals?.[0]?.pendingOrders || 0,
            delivered: orderStats[0]?.totals?.[0]?.deliveredOrders || 0,
            revenue: orderStats[0]?.totals?.[0]?.totalRevenue || 0,
            averageValue: orderStats[0]?.totals?.[0]?.averageOrderValue || 0
          },
          products: {
            total: productStats[0]?.totals?.[0]?.totalProducts || 0,
            totalStock: productStats[0]?.totals?.[0]?.totalStock || 0,
            averagePrice: productStats[0]?.totals?.[0]?.averagePrice || 0,
            outOfStock: productStats[0]?.totals?.[0]?.outOfStock || 0
          },
          users: {
            total: userStats[0]?.totals?.[0]?.totalUsers || 0,
            active: userStats[0]?.totals?.[0]?.activeUsers || 0,
            newThisMonth: userStats[0]?.newThisMonth?.[0]?.count || 0
          },
          blogs: {
            total: blogStats[0]?.totals?.[0]?.totalBlogs || 0
          }
        },
        recent: {
          orders: recentOrders || [],
          users: recentUsers || []
        },
        charts: {
          revenueByBrand: revenueByBrand || [],
          orderStatus: orderStatusStats || [],
          topProducts: topProducts || [],
          productsByBrand: productStats[0]?.byBrand || [],
          usersByBrand: userStats[0]?.byBrand || [],
          ordersByBrand: orderStats[0]?.byBrand || [],
          blogsByBrand: blogStats[0]?.byBrand || []
        },
        trends: await getTrendsData(brand as string)
      }
    };

    res.status(200).json(dashboardData);

  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// Helper function for trends
const getTrendsData = async (brandFilter?: string) => {
  try {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      return date;
    }).reverse();

    const match: any = {};
    if (brandFilter) {
      match.brand = brandFilter;
    }

    const [orderTrends, userTrends] = await Promise.all([
      Order.aggregate([
        {
          $match: {
            createdAt: {
              $gte: last7Days[0]
            }
          }
        },
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
            },
            orders: { $sum: 1 },
            revenue: { $sum: "$totalAmount" }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      User.aggregate([
        {
          $match: {
            role: "customer",
            createdAt: {
              $gte: last7Days[0]
            }
          }
        },
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
            },
            users: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ])
    ]);

    return last7Days.map(date => {
      const dateStr = date.toISOString().split('T')[0];
      const orderData = orderTrends?.find(d => d._id === dateStr);
      const userData = userTrends?.find(d => d._id === dateStr);
      
      return {
        date: dateStr,
        displayDate: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        orders: orderData?.orders || 0,
        revenue: orderData?.revenue || 0,
        newUsers: userData?.users || 0
      };
    });
  } catch (error) {
    console.error("Error fetching trends:", error);
    return [];
  }
};

// @desc    Get quick stats
// @route   GET /api/admin/dashboard/quick-stats
// @access  Private/Admin
export const getQuickStats = async (req: Request, res: Response) => {
  try {
    const [totalOrders, totalProducts, totalUsers, totalRevenue, recentOrdersCount] = await Promise.all([
      Order.countDocuments(),
      Product.countDocuments(),
      User.countDocuments({ role: "customer" }),
      Order.aggregate([
        { $group: { _id: null, total: { $sum: "$totalAmount" } } }
      ]),
      Order.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
      })
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalOrders: totalOrders || 0,
        totalProducts: totalProducts || 0,
        totalUsers: totalUsers || 0,
        totalRevenue: totalRevenue[0]?.total || 0,
        recentOrders: recentOrdersCount || 0
      }
    });

  } catch (error) {
    console.error("Quick stats error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
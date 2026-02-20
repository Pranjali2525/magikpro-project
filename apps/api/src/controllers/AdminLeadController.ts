import { Request, Response } from "express";
import Lead from "../models/LeadModel";
import User from "../models/UsersModel";
import mongoose from "mongoose";

const getStringParam = (param: string | string[] | undefined): string => {
  if (!param) return "";
  return Array.isArray(param) ? param[0] : param;
};

export const getLeads = async (req: Request, res: Response) => {
  try {
    const brandId = getStringParam(req.query.brandId as any);
    const status = getStringParam(req.query.status as any);
    const type = getStringParam(req.query.type as any);
    const assignedTo = getStringParam(req.query.assignedTo as any);
    const search = getStringParam(req.query.search as any);
    const fromDate = getStringParam(req.query.fromDate as any);
    const toDate = getStringParam(req.query.toDate as any);
    const page = parseInt(getStringParam(req.query.page as any) || "1");
    const limit = parseInt(getStringParam(req.query.limit as any) || "10");

    // Build filter
    const filter: any = {};

    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      filter.brandId = new mongoose.Types.ObjectId(brandId);
    }

    if (status) {
      filter.status = status;
    }

    if (type) {
      filter.type = type;
    }

    if (assignedTo && mongoose.Types.ObjectId.isValid(assignedTo)) {
      filter.assignedTo = new mongoose.Types.ObjectId(assignedTo);
    }

    // Date range filter
    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) {
        filter.createdAt.$gte = new Date(fromDate);
      }
      if (toDate) {
        filter.createdAt.$lte = new Date(toDate);
      }
    }

    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { businessName: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } }
      ];
    }

    // Pagination
    const skip = (page - 1) * limit;

    // Get leads
    const leads = await Lead.find(filter)
      .populate("brandId", "name slug logo")
      .populate("assignedTo", "name email")
      .populate("notes.addedBy", "name email")
      .populate("convertedToUser", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await Lead.countDocuments(filter);

    // Get statistics
    const stats = await Lead.aggregate([
      {
        $facet: {
          byStatus: [
            { $group: { _id: "$status", count: { $sum: 1 } } }
          ],
          byType: [
            { $group: { _id: "$type", count: { $sum: 1 } } }
          ],
          byBrand: [
            { $group: { _id: "$brandId", count: { $sum: 1 } } }
          ],
          overview: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                new: { $sum: { $cond: [{ $eq: ["$status", "new"] }, 1, 0] } },
                contacted: { $sum: { $cond: [{ $eq: ["$status", "contacted"] }, 1, 0] } },
                qualified: { $sum: { $cond: [{ $eq: ["$status", "qualified"] }, 1, 0] } },
                converted: { $sum: { $cond: [{ $eq: ["$status", "converted"] }, 1, 0] } },
                lost: { $sum: { $cond: [{ $eq: ["$status", "lost"] }, 1, 0] } }
              }
            }
          ]
        }
      }
    ]);

    res.status(200).json({
      success: true,
      leads,
      stats: stats[0] || { byStatus: [], byType: [], byBrand: [], overview: [] },
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error("Get leads error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getLeadById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const lead = await Lead.findById(id)
      .populate("brandId", "name slug logo")
      .populate("assignedTo", "name email")
      .populate("notes.addedBy", "name email")
      .populate("convertedToUser", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.status(200).json({
      success: true,
      lead
    });

  } catch (error) {
    console.error("Get lead by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateLeadStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const validStatuses = ["new", "contacted", "qualified", "converted", "lost"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value"
      });
    }

    const updateData: any = { status };
    
    // If status is "contacted", set contactedAt
    if (status === "contacted") {
      updateData.contactedAt = new Date();
    }

    const lead = await Lead.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead status updated successfully",
      lead
    });

  } catch (error) {
    console.error("Update lead status error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const assignLead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const lead = await Lead.findByIdAndUpdate(
      id,
      { assignedTo: userId },
      { new: true, runValidators: true }
    ).populate("assignedTo", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead assigned successfully",
      lead
    });

  } catch (error) {
    console.error("Assign lead error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const addLeadNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note text is required"
      });
    }

    const lead = await Lead.findByIdAndUpdate(
      id,
      {
        $push: {
          notes: {
            text,
            addedBy: (req as any).user?._id,
            addedAt: new Date()
          }
        }
      },
      { new: true, runValidators: true }
    ).populate("notes.addedBy", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Note added successfully",
      notes: lead.notes
    });

  } catch (error) {
    console.error("Add lead note error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateLead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    // Remove fields that shouldn't be updated directly
    delete updates._id;
    delete updates.brandId;
    delete updates.notes;
    delete updates.convertedToUser;
    delete updates.convertedAt;

    const lead = await Lead.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate("brandId", "name slug")
     .populate("assignedTo", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      lead
    });

  } catch (error) {
    console.error("Update lead error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const convertLeadToCustomer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const lead = await Lead.findById(id).populate("brandId");;

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    const brandName = lead.brandId?.name?.toLowerCase();

    if (!brandName || !["magikpro", "nutrinative"].includes(brandName)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand associated with lead"
      });
    }

    // Check if user already exists with this email
    let user = await User.findOne({ email: lead.email });

    if (!user) {
      // Create new customer user
      user = await User.create({
        name: lead.name,
        email: lead.email,
        password: Math.random().toString(36).slice(-8), // Random password
        role: "customer",
        brand: brandName,
        isActive: true
      });
    }

    // Update lead with conversion info
    lead.status = "converted";
    lead.convertedToUser = user._id;
    lead.convertedAt = new Date();
    await lead.save();

    res.status(200).json({
      success: true,
      message: "Lead converted to customer successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Convert lead error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const setFollowUp = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nextFollowUp } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const lead = await Lead.findByIdAndUpdate(
      id,
      { nextFollowUp: new Date(nextFollowUp) },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Follow-up date set successfully",
      nextFollowUp: lead.nextFollowUp
    });

  } catch (error) {
    console.error("Set follow-up error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const deleteLead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead ID"
      });
    }

    const lead = await Lead.findByIdAndDelete(id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead deleted successfully"
    });

  } catch (error) {
    console.error("Delete lead error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const exportLeadsCSV = async (req: Request, res: Response) => {
  try {
    const brandId = getStringParam(req.query.brandId as any);
    const status = getStringParam(req.query.status as any);
    const fromDate = getStringParam(req.query.fromDate as any);
    const toDate = getStringParam(req.query.toDate as any);

    const filter: any = {};

    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      filter.brandId = new mongoose.Types.ObjectId(brandId);
    }

    if (status) {
      filter.status = status;
    }

    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) filter.createdAt.$gte = new Date(fromDate);
      if (toDate) filter.createdAt.$lte = new Date(toDate);
    }

    const leads = await Lead.find(filter)
      .populate("brandId", "name")
      .populate("assignedTo", "name")
      .lean();

    // Create CSV header
    const csvHeader = [
      "Lead ID",
      "Brand",
      "Type",
      "Name",
      "Email",
      "Phone",
      "City",
      "State",
      "Business Name",
      "Status",
      "Assigned To",
      "Created At",
      "Message"
    ].join(",");

    // Create CSV rows
    const csvRows = leads.map(lead => [
      lead._id.toString(),
      lead.brandId?.name || "",
      lead.type,
      lead.name,
      lead.email,
      lead.phone,
      lead.city || "",
      lead.state || "",
      lead.businessName || "",
      lead.status,
      lead.assignedTo?.name || "",
      new Date(lead.createdAt).toLocaleDateString(),
      `"${lead.message.replace(/"/g, '""')}"` // Escape quotes in message
    ].join(","));

    const csv = [csvHeader, ...csvRows].join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=leads.csv");
    res.status(200).send(csv);

  } catch (error) {
    console.error("Export leads error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getLeadStats = async (req: Request, res: Response) => {
  try {
    const brandId = getStringParam(req.query.brandId as any);

    const match: any = {};
    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      match.brandId = new mongoose.Types.ObjectId(brandId);
    }

    const stats = await Lead.aggregate([
      { $match: match },
      {
        $facet: {
          overview: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                new: { $sum: { $cond: [{ $eq: ["$status", "new"] }, 1, 0] } },
                contacted: { $sum: { $cond: [{ $eq: ["$status", "contacted"] }, 1, 0] } },
                qualified: { $sum: { $cond: [{ $eq: ["$status", "qualified"] }, 1, 0] } },
                converted: { $sum: { $cond: [{ $eq: ["$status", "converted"] }, 1, 0] } },
                lost: { $sum: { $cond: [{ $eq: ["$status", "lost"] }, 1, 0] } }
              }
            }
          ],
          byType: [
            {
              $group: {
                _id: "$type",
                count: { $sum: 1 }
              }
            }
          ],
          byBrand: [
            {
              $group: {
                _id: "$brandId",
                count: { $sum: 1 }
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
            { $unwind: "$brand" }
          ],
          recentActivity: [
            { $sort: { createdAt: -1 } },
            { $limit: 10 },
            {
              $project: {
                name: 1,
                type: 1,
                status: 1,
                createdAt: 1
              }
            }
          ]
        }
      }
    ]);

    res.status(200).json({
      success: true,
      stats: stats[0] || {}
    });

  } catch (error) {
    console.error("Get lead stats error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
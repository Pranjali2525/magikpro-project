import { Request, Response } from "express";
import Lead from "../models/LeadModel";
import Brand from "../models/BrandModel";
import mongoose from "mongoose";

const getClientIp = (req: Request): string => {
  const forwarded = req.headers["x-forwarded-for"];
  const ip = forwarded ? (typeof forwarded === "string" ? forwarded : forwarded[0]) : req.socket.remoteAddress;
  return ip || "unknown";
};

export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      type,
      name,
      email,
      phone,
      city,
      state,
      country,
      pincode,
      businessName,
      businessType,
      annualTurnover,
      existingBrands,
      message
    } = req.body;

    // Validate required fields
    if (!brandId || !name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: brandId, name, email, phone, message"
      });
    }

    // Validate brandId
    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    // Check if brand exists
    const brand = await Brand.findById(brandId);
    if (!brand) {
      return res.status(400).json({
        success: false,
        message: "Brand not found"
      });
    }

    // Create lead
    const lead = await Lead.create({
      brandId,
      type: type || "contact",
      name,
      email,
      phone,
      city,
      state,
      country: country || "India",
      pincode,
      businessName,
      businessType,
      annualTurnover,
      existingBrands: existingBrands ? existingBrands.split(",").map((s: string) => s.trim()) : [],
      message,
      source: "contact-form",
      userAgent: req.headers["user-agent"],
      ipAddress: getClientIp(req),
      status: "new"
    });

    // TODO: Send email notification to admin
    // TODO: Send auto-reply to customer

    res.status(201).json({
      success: true,
      message: "Thank you for contacting us. We will get back to you soon.",
      leadId: lead._id
    });

  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const submitDistributorEnquiry = async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      name,
      email,
      phone,
      city,
      state,
      businessName,
      businessType,
      annualTurnover,
      existingBrands,
      message
    } = req.body;

    // Validate required fields
    if (!brandId || !name || !email || !phone || !businessName) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    // Validate brandId
    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    // Create lead
    const lead = await Lead.create({
      brandId,
      type: "distributor",
      name,
      email,
      phone,
      city,
      state,
      businessName,
      businessType,
      annualTurnover,
      existingBrands: existingBrands ? existingBrands.split(",").map((s: string) => s.trim()) : [],
      message: message || "Interested in distribution",
      source: "distributor-form",
      userAgent: req.headers["user-agent"],
      ipAddress: getClientIp(req),
      status: "new"
    });

    res.status(201).json({
      success: true,
      message: "Thank you for your distributor enquiry. Our team will contact you shortly.",
      leadId: lead._id
    });

  } catch (error) {
    console.error("Distributor enquiry error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const requestCallback = async (req: Request, res: Response) => {
  try {
    const { brandId, name, phone, message } = req.body;

    if (!brandId || !name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    const lead = await Lead.create({
      brandId,
      type: "callback",
      name,
      email: "not-provided@example.com", // Placeholder
      phone,
      message: message || "Requested callback",
      source: "callback-form",
      userAgent: req.headers["user-agent"],
      ipAddress: getClientIp(req),
      status: "new"
    });

    res.status(201).json({
      success: true,
      message: "We will call you back soon.",
      leadId: lead._id
    });

  } catch (error) {
    console.error("Callback request error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
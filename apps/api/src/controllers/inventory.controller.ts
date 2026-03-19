import { Request, Response } from "express";
import mongoose from "mongoose";
import Inventory from "../models/InventoryModel";
import { create } from "domain";

// create
export const createInventory = async (req: Request, res: Response) => {
  try {
    const { name, description, sku, image, price, stock, brand, gst } = req.body;

    if (!name || !description || !sku || !price) {
      return res.status(400).json({
        success: false,
        message: "Required fields: name, description, sku, price"
      });
    }

    if (!brand || !mongoose.Types.ObjectId.isValid(brand)) {
  return res.status(400).json({
    success: false,
    message: "Valid brand is required"
  });
}

    
    const existing = await Inventory.findOne({ sku });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "SKU already exists"
      });
    }

    const item = await Inventory.create({
      name,
      description,
      sku,
      image: image || "",
      price,
      stock: stock || 0,
      brand: new mongoose.Types.ObjectId(brand),
      gst: gst || 0
    });

    

    res.status(201).json({
      success: true,
      message: "Inventory item created",
      item
    });

  } catch (error: any) {
  console.error("CREATE ERROR:", error.message);

  res.status(500).json({
    success: false,
    message: error.message
  });
}
};



// get
export const getInventory = async (req: Request, res: Response) => {
  try {
    const { search, page = 1, limit = 10, brand } = req.query;

    const filter: any = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { sku: { $regex: search, $options: "i" } }
      ];
    }

    if (brand) {
  filter.brand = brand;
}

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const items = await Inventory.find(filter)
     .populate("brand", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Inventory.countDocuments(filter);

    res.status(200).json({
      success: true,
      items,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};



// get by id
export const getInventoryById = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID"
      });
    }

    const item = await Inventory.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.status(200).json({
      success: true,
      item
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};


// update
export const updateInventory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      sku,
      image,
      price,
      stock,
      brand,
      gst
    } = req.body;

    const item = await Inventory.findByIdAndUpdate(
      id,
      {
        name,
        description,
        sku,
        image,
        price,
        stock,
        brand,
        gst: gst ?? 0   // 🔥 IMPORTANT FIX
      },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Updated successfully",
      item
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

// delete
export const deleteInventory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const item = await Inventory.findByIdAndDelete(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ success: false });
  }
};



// stock control
export const adjustStock = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { type, quantity } = req.body; // type: add | remove

    const item = await Inventory.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (type === "add") {
      item.stock += quantity;
    } else if (type === "remove") {
      if (item.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: "Not enough stock"
        });
      }
      item.stock -= quantity;
    }

    await item.save();

    res.status(200).json({
      success: true,
      message: "Stock updated",
      stock: item.stock
    });

  } catch (error) {
    res.status(500).json({ success: false });
  }
};
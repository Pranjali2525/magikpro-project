// backend/src/controllers/admin/leadImport.controller.ts
import { Request, Response } from "express";
import Lead from "../models/LeadModel";
import mongoose from "mongoose";
const csv = require('csv-parser');
import { Readable } from 'stream';

// Helper to parse CSV buffer
const parseCSV = (buffer: Buffer): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const results: any[] = [];
    
    // Create a readable stream from the buffer
    const readable = Readable.from(buffer.toString());
    
    // Pipe through csv-parser
    readable
      .pipe(csv({
        mapHeaders: ({ header }: { header: string }) => header.trim(),
        mapValues: ({ value }: { value: string }) => value.trim()
      }))
      .on('data', (data : any) => {
        // Only push if data has some keys (not empty row)
        if (Object.keys(data).length > 0) {
          results.push(data);
        }
      })
      .on('end', () => {
        resolve(results);
      })
      .on('error', (error: Error) => {
        console.error("CSV parse error:", error);
        reject(error);
      });
  });
};

// @desc    Import leads from CSV
// @route   POST /api/admin/leads/import
// @access  Private/Admin
export const importLeads = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a CSV file"
      });
    }

    // Parse CSV file
    let records;
    try {
      records = await parseCSV(req.file.buffer);
    } catch (error) {
      console.error("Parse error:", error);
      return res.status(400).json({
        success: false,
        message: "Invalid CSV format. Please check your file."
      });
    }

    if (records.length === 0) {
      return res.status(400).json({
        success: false,
        message: "CSV file is empty"
      });
    }

    // Validate required columns
    const requiredColumns = ['name', 'email', 'phone'];
    const firstRow = records[0];
    
    const missingColumns = requiredColumns.filter(col => !(col in firstRow));

    if (missingColumns.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required columns: ${missingColumns.join(', ')}. Found columns: ${Object.keys(firstRow).join(', ')}`
      });
    }

    // Process each record
    const results = {
      total: records.length,
      imported: 0,
      failed: 0,
      errors: [] as any[]
    };

    for (const [index, record] of records.entries()) {
      try {
        // Validate required fields
        if (!record.name || !record.email || !record.phone) {
          throw new Error(`Missing required fields: name=${record.name}, email=${record.email}, phone=${record.phone}`);
        }

        // Check if lead already exists
        const existingLead = await Lead.findOne({ 
          email: record.email.toLowerCase().trim() 
        });

        if (existingLead) {
          throw new Error(`Lead with email ${record.email} already exists`);
        }

        // Determine lead type
        let type = 'contact';
        if (record.type && ['distributor', 'callback', 'newsletter'].includes(record.type.toLowerCase())) {
          type = record.type.toLowerCase();
        }

        const defaultBrand = await mongoose.model("Brand").findOne();
        const defaultBrandId = (defaultBrand as any)?._id;

        // Create lead
        await Lead.create({
          brandId: defaultBrandId, 
          type,
          name: record.name.trim(),
          email: record.email.toLowerCase().trim(),
          phone: record.phone.trim(),
          city: record.city?.trim(),
          state: record.state?.trim(),
          businessName: record.businessName?.trim(),
          message: record.message?.trim() || 'Imported via CSV',
          source: 'csv-import',
          status: 'new',
          notes: [],
          userAgent: req.headers['user-agent'],
          ipAddress: req.ip
        });

        results.imported++;
      } catch (error: any) {
        results.failed++;
        results.errors.push({
          row: index + 2,
          email: record.email || 'unknown',
          error: error.message
        });
      }
    }

    res.status(200).json({
      success: true,
      message: `Imported ${results.imported} leads successfully`,
      imported: results.imported,
      failed: results.failed,
      errors: results.errors.length > 0 ? results.errors : undefined
    });

  } catch (error) {
    console.error("Import leads error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Download sample CSV template
// @route   GET /api/admin/leads/sample-csv
// @access  Private/Admin
export const downloadSampleCSV = async (req: Request, res: Response) => {
  try {
    // Create sample CSV content with headers
    const sampleData = [
      ['name', 'email', 'phone', 'type', 'city', 'state', 'businessName', 'message'],
      ['John Doe', 'john@example.com', '9876543210', 'distributor', 'Mumbai', 'Maharashtra', 'Health Store', 'Interested in bulk order'],
      ['Jane Smith', 'jane@example.com', '9876543211', 'contact', 'Delhi', 'Delhi', '', 'Product inquiry'],
      ['Bob Johnson', 'bob@example.com', '9876543212', 'callback', 'Bangalore', 'Karnataka', '', 'Call me after 6 PM']
    ];

    const csvContent = sampleData.map(row => row.join(',')).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=sample-leads-import.csv');
    res.status(200).send(csvContent);

  } catch (error) {
    console.error("Download sample error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
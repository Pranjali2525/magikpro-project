import { Request, Response } from 'express';
import Brand from '../models/BrandModel';
import nodemailer from 'nodemailer';

// Get email settings for a brand
export const getEmailSettings = async (req: Request, res: Response) => {
  try {
    const { brandId } = req.params;
    
    const brand = await Brand.findById(brandId).select('emailConfig emailTemplates');
    
    if (!brand) {
      return res.status(404).json({ status: 'error', message: 'Brand not found' });
    }

    return res.status(200).json({
      status: 'success',
      data: {
        emailConfig: brand.emailConfig || {},
        emailTemplates: brand.emailTemplates || {}
      }
    });
  } catch (error) {
    console.error('Get email settings error:', error);
    return res.status(500).json({ status: 'error', message: 'Failed to fetch email settings' });
  }
};

// Update email configuration
export const updateEmailConfig = async (req: Request, res: Response) => {
  try {
    const { brandId } = req.params;
    const { host, port, secure, user, password, fromName, fromEmail } = req.body;

    const brand = await Brand.findByIdAndUpdate(
      brandId,
      {
        $set: {
          'emailConfig.host': host,
          'emailConfig.port': port,
          'emailConfig.secure': secure,
          'emailConfig.user': user,
          'emailConfig.password': password,
          'emailConfig.fromName': fromName,
          'emailConfig.fromEmail': fromEmail
        }
      },
      { new: true }
    );

    if (!brand) {
      return res.status(404).json({ status: 'error', message: 'Brand not found' });
    }

    // Test email configuration
    try {
      // You can add a test email send here
    } catch (testError) {
      console.warn('Email config test failed:', testError);
    }

    return res.status(200).json({
      status: 'success',
      message: 'Email configuration updated successfully',
      data: brand.emailConfig
    });
  } catch (error) {
    console.error('Update email config error:', error);
    return res.status(500).json({ status: 'error', message: 'Failed to update email config' });
  }
};

// Test email configuration
export const testEmailConfig = async (req: Request, res: Response) => {
  try {
    const { testEmail } = req.body;
    const brandSlug = req.headers['x-brand'] as string; // ✅ Get slug from header
    
    if (!testEmail) {
      return res.status(400).json({
        status: 'error',
        message: 'Test email address is required'
      });
    }

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header (x-brand) is required'
      });
    }

    // ✅ Find brand by slug (not by ID from params)
    const brand = await Brand.findOne({ slug: brandSlug });
    
    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    if (!brand.emailConfig || !brand.emailConfig.user || !brand.emailConfig.password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email not configured for this brand'
      });
    }

    // Create transporter with brand's settings
    const transporter = nodemailer.createTransport({
      host: brand.emailConfig.host,
      port: brand.emailConfig.port,
      secure: brand.emailConfig.secure,
      auth: {
        user: brand.emailConfig.user,
        pass: brand.emailConfig.password,
      },
    });

    // Send test email
    await transporter.sendMail({
      from: `"${brand.emailConfig.fromName || brand.name}" <${brand.emailConfig.fromEmail || brand.email}>`,
      to: testEmail,
      subject: `Test Email from ${brand.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: ${brand.primaryColor || '#333'};">Email Configuration Test</h2>
          <p>This is a test email from <strong>${brand.name}</strong>.</p>
          <p>If you're receiving this, your email settings are configured correctly!</p>
          <hr>
          <p style="color: #666; font-size: 12px;">Sent at: ${new Date().toLocaleString()}</p>
        </div>
      `,
    });

    return res.status(200).json({
      status: 'success',
      message: 'Test email sent successfully'
    });

  } catch (error: any) {
    console.error('Test email error:', error);
    
    // Return specific error message
    return res.status(500).json({ 
      status: 'error', 
      message: error.message || 'Failed to send test email'
    });
  }
};
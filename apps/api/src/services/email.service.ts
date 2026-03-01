import nodemailer from 'nodemailer';
import Brand from '../models/BrandModel';
import { getWelcomeEmail } from '../templates/welcome.email';
import { getOrderConfirmationEmail } from '../templates/orderConfirmation.email';
// import { getOrderStatusEmail } from '../templates/orderStatus.email';
// import { getOrderCancelledEmail } from '../templates/orderCancelled.email';
// import { getPasswordResetEmail } from '../templates/passwordReset.email';
// import { getDeliveryConfirmationEmail } from '../templates/deliveryConfirmation.email';

export type EmailType = 
  | 'welcome'
  | 'orderConfirmation'
  | 'orderStatus'
  | 'orderCancelled'
  | 'passwordReset'
  | 'deliveryConfirmation';

interface EmailData {
  [key: string]: any;
}

class EmailService {
  private async getTransporter(brandId: string) {
    const brand = await Brand.findById(brandId);
    
    if (!brand) {
      throw new Error('Brand not found');
    }

    if (!brand.emailConfig || !brand.emailConfig.user || !brand.emailConfig.password) {
      throw new Error(`Email not configured for brand: ${brand.name}`);
    }

    return nodemailer.createTransport({
      host: brand.emailConfig.host,
      port: brand.emailConfig.port,
      secure: brand.emailConfig.secure,
      auth: {
        user: brand.emailConfig.user,
        pass: brand.emailConfig.password,
      },
    });
  }

  private getEmailTemplate(type: EmailType, brand: any, data: EmailData): string {
    // Check if brand has custom template
    if (brand.emailTemplates && brand.emailTemplates[type]) {
      // You can implement custom template rendering here
      return brand.emailTemplates[type];
    }

    // Use default templates
    switch (type) {
      case 'welcome':
        return getWelcomeEmail(data.userName, brand);
      case 'orderConfirmation':
        return getOrderConfirmationEmail(data.order, brand);
    //   case 'orderStatus':
    //     return getOrderStatusEmail(data.order, brand);
    //   case 'orderCancelled':
    //     return getOrderCancelledEmail(data.order, brand);
    //   case 'passwordReset':
    //     return getPasswordResetEmail(data.resetLink, data.userName, brand);
    //   case 'deliveryConfirmation':
    //     return getDeliveryConfirmationEmail(data.order, brand);
      default:
        throw new Error(`Unknown email type: ${type}`);
    }
  }

  async sendEmail(
    brandId: string,
    to: string,
    type: EmailType,
    data: EmailData
  ): Promise<void> {
    try {
      const brand = await Brand.findById(brandId);
      
      if (!brand) {
        throw new Error('Brand not found');
      }

      const transporter = await this.getTransporter(brandId);
      const html = this.getEmailTemplate(type, brand, data);

      const subjectMap: Record<EmailType, string> = {
        welcome: `Welcome to ${brand.name}!`,
        orderConfirmation: `Order Confirmation - ${data.order?.orderNumber || ''}`,
        orderStatus: `Order Status Update - ${data.order?.orderNumber || ''}`,
        orderCancelled: `Order Cancelled - ${data.order?.orderNumber || ''}`,
        passwordReset: 'Password Reset Request',
        deliveryConfirmation: `Your Order Has Been Delivered - ${data.order?.orderNumber || ''}`,
      };

      await transporter.sendMail({
        from: `"${brand.emailConfig?.fromName || brand.name}" <${brand.emailConfig?.fromEmail || brand.email}>`,
        to,
        subject: subjectMap[type],
        html,
      });

      console.log(`✅ Email sent: ${type} to ${to} for brand ${brand.name}`);
    } catch (error) {
      console.error('❌ Email sending failed:', error);
      throw error;
    }
  }
}

export default new EmailService();
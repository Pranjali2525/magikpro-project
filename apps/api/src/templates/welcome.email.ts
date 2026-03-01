export const getWelcomeEmail = (userName: string, brand: any) => {
  const currentYear = new Date().getFullYear();
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to ${brand.name}</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 0; background-color: #f4f4f4;">
      <div style="max-width: 600px; margin: 20px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        
        <!-- Header with Brand Color -->
        <div style="background: ${brand.primaryColor}; padding: 30px 20px; text-align: center;">
          ${brand.logo ? `<img src="${brand.logo}" alt="${brand.name}" style="max-height: 60px; margin-bottom: 15px;">` : ''}
          <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to ${brand.name}!</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 30px;">
          <h2 style="color: #333; margin-top: 0;">Hello ${userName},</h2>
          
          <p style="color: #555; font-size: 16px;">Thank you for joining <strong style="color: ${brand.primaryColor};">${brand.name}</strong>. We're thrilled to have you as part of our community!</p>
          
          <div style="background: #f9f9f9; border-left: 4px solid ${brand.primaryColor}; padding: 20px; margin: 30px 0;">
            <h3 style="color: #333; margin-top: 0;">What you can do now:</h3>
            <ul style="color: #555; padding-left: 20px;">
              <li>Browse our latest products</li>
              <li>Create your wishlist</li>
              <li>Track your orders</li>
              <li>Get exclusive offers</li>
            </ul>
          </div>

          <div style="text-align: center; margin: 40px 0;">
            <a href="https://${brand.domain}/products" 
               style="background: ${brand.primaryColor}; color: white; padding: 14px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Start Shopping
            </a>
          </div>

          <p style="color: #777; font-size: 14px; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
            If you have any questions, feel free to <a href="https://${brand.domain}/contact" style="color: ${brand.primaryColor}; text-decoration: none;">contact us</a>.
          </p>
        </div>

        <!-- Footer -->
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
          <p style="margin: 5px 0;">© ${currentYear} ${brand.name}. All rights reserved.</p>
          <p style="margin: 5px 0;">
            <a href="https://${brand.domain}/privacy-policy" style="color: #999; text-decoration: none; margin: 0 10px;">Privacy Policy</a>
            |
            <a href="https://${brand.domain}/terms-conditions" style="color: #999; text-decoration: none; margin: 0 10px;">Terms of Service</a>
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};
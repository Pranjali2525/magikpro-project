export const getPasswordResetEmail = (resetLink: string, userName: string, brand: any) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reset Your Password</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 0; background-color: #f4f4f4;">
      <div style="max-width: 600px; margin: 20px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        
        <!-- Header with Brand Color -->
        <div style="background: ${brand.primaryColor}; padding: 30px 20px; text-align: center;">
          ${brand.logo ? `<img src="${brand.logo}" alt="${brand.name}" style="max-height: 60px; margin-bottom: 15px;">` : ''}
          <h1 style="color: white; margin: 0; font-size: 28px;">Reset Your Password</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 30px;">
          <h2 style="color: #333; margin-top: 0;">Hello ${userName},</h2>
          
          <p style="color: #555; font-size: 16px;">We received a request to reset your password for your <strong>${brand.name}</strong> account.</p>
          
          <div style="text-align: center; margin: 40px 0;">
            <a href="${resetLink}" 
               style="background: ${brand.primaryColor}; color: white; padding: 14px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Reset Password
            </a>
          </div>

          <p style="color: #777; font-size: 14px;">This link will expire in <strong>1 hour</strong>.</p>
          
          <p style="color: #777; font-size: 14px;">If you didn't request this, please ignore this email or contact support if you have concerns.</p>

          <div style="background: #f9f9f9; border-radius: 5px; padding: 15px; margin: 30px 0;">
            <p style="color: #555; font-size: 13px; margin: 0;">
              <strong>Can't click the button?</strong> Copy and paste this link into your browser:
              <br>
              <a href="${resetLink}" style="color: ${brand.primaryColor}; word-break: break-all;">${resetLink}</a>
            </p>
          </div>
        </div>

        <!-- Footer -->
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
          <p style="margin: 5px 0;">© ${new Date().getFullYear()} ${brand.name}. All rights reserved.</p>
          <p style="margin: 5px 0;">
            <a href="https://${brand.domain}/privacy-policy" style="color: #999; text-decoration: none;">Privacy Policy</a>
            |
            <a href="https://${brand.domain}/contact" style="color: #999; text-decoration: none;">Contact Support</a>
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};
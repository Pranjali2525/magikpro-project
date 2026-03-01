export const getOrderConfirmationEmail = (order: any, brand: any) => {
  const currentYear = new Date().getFullYear();
  
  const itemsList = order.items.map((item: any) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">
        <img src="${item.image || ''}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
      </td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.quantity}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">₹${item.price}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">₹${item.total}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation - ${order.orderNumber}</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 0; background-color: #f4f4f4;">
      <div style="max-width: 600px; margin: 20px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        
        <!-- Header -->
        <div style="background: ${brand.primaryColor}; padding: 30px 20px; text-align: center;">
          ${brand.logo ? `<img src="${brand.logo}" alt="${brand.name}" style="max-height: 60px; margin-bottom: 15px;">` : ''}
          <h1 style="color: white; margin: 0; font-size: 28px;">Thank You for Your Order!</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 30px;">
          <h2 style="color: #333; margin-top: 0;">Hello ${order.customer.name},</h2>
          
          <p style="color: #555; font-size: 16px;">Your order has been confirmed and is being processed.</p>

          <!-- Order Details -->
          <div style="background: #f9f9f9; border-radius: 10px; padding: 20px; margin: 30px 0;">
            <h3 style="color: #333; margin-top: 0; border-bottom: 2px solid ${brand.primaryColor}; padding-bottom: 10px;">Order Summary</h3>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr>
                <th style="text-align: left; padding: 10px; background: #eee;">Order Number</th>
                <td style="padding: 10px; background: #eee; font-weight: bold;">${order.orderNumber}</td>
              </tr>
              <tr>
                <th style="text-align: left; padding: 10px;">Order Date</th>
                <td style="padding: 10px;">${new Date(order.createdAt).toLocaleDateString()}</td>
              </tr>
              <tr>
                <th style="text-align: left; padding: 10px; background: #eee;">Payment Method</th>
                <td style="padding: 10px; background: #eee; text-transform: capitalize;">${order.paymentMethod}</td>
              </tr>
              <tr>
                <th style="text-align: left; padding: 10px;">Payment Status</th>
                <td style="padding: 10px; text-transform: capitalize;">
                  <span style="background: ${order.paymentStatus === 'paid' ? '#4CAF50' : '#ff9800'}; color: white; padding: 5px 10px; border-radius: 5px; font-size: 12px;">
                    ${order.paymentStatus}
                  </span>
                </td>
              </tr>
            </table>

            <!-- Items Table -->
            <h4 style="color: #333; margin: 20px 0 10px;">Items Ordered:</h4>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background: #f0f0f0;">
                  <th style="padding: 10px; text-align: left;">Product</th>
                  <th style="padding: 10px; text-align: left;">Name</th>
                  <th style="padding: 10px; text-align: left;">Qty</th>
                  <th style="padding: 10px; text-align: left;">Price</th>
                  <th style="padding: 10px; text-align: left;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList}
              </tbody>
            </table>

            <!-- Totals -->
            <table style="width: 100%; margin-top: 20px;">
              <tr>
                <td style="text-align: right; padding: 5px; font-weight: bold;">Subtotal:</td>
                <td style="padding: 5px; width: 100px; text-align: right;">₹${order.subtotal}</td>
              </tr>
              <tr>
                <td style="text-align: right; padding: 5px; font-weight: bold;">Shipping:</td>
                <td style="padding: 5px; text-align: right;">₹${order.shippingCost || 0}</td>
              </tr>
              <tr>
                <td style="text-align: right; padding: 5px; font-weight: bold;">Tax:</td>
                <td style="padding: 5px; text-align: right;">₹${order.tax || 0}</td>
              </tr>
              <tr>
                <td style="text-align: right; padding: 5px; font-weight: bold; font-size: 18px;">Total:</td>
                <td style="padding: 5px; text-align: right; font-weight: bold; font-size: 18px; color: ${brand.primaryColor};">₹${order.totalAmount}</td>
              </tr>
            </table>

            <!-- Shipping Address -->
            <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #eee;">
              <h4 style="color: #333; margin: 0 0 10px;">Shipping Address:</h4>
              <p style="color: #555; margin: 5px 0;">${order.customer.name}</p>
              <p style="color: #555; margin: 5px 0;">${order.customer.phone}</p>
              <p style="color: #555; margin: 5px 0;">${order.customer.address}</p>
              <p style="color: #555; margin: 5px 0;">${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}</p>
            </div>
          </div>

          <!-- Track Order Button -->
          <div style="text-align: center; margin: 40px 0;">
            <a href="https://${brand.domain}/track?order=${order.orderNumber}"
               style="background: ${brand.primaryColor}; color: white; padding: 14px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Track Your Order
            </a>
          </div>

          <p style="color: #777; font-size: 14px; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
            Thank you for shopping with ${brand.name}!
          </p>
        </div>

        <!-- Footer -->
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
          <p style="margin: 5px 0;">© ${currentYear} ${brand.name}. All rights reserved.</p>
          <p style="margin: 5px 0;">${brand.address}</p>
          <p style="margin: 5px 0;">
            <a href="https://${brand.domain}/contact" style="color: #999; text-decoration: none;">Contact Support</a>
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};
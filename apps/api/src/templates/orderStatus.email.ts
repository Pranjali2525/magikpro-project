export const getOrderStatusEmail = (order: any, brand: any) => {
  const statusColors: Record<string, string> = {
    pending: '#f59e0b',
    processing: '#3b82f6',
    shipped: '#8b5cf6',
    delivered: '#10b981',
    cancelled: '#ef4444',
    returned: '#f97316'
  };

  const statusIcons: Record<string, string> = {
    pending: '⏳',
    processing: '⚙️',
    shipped: '🚚',
    delivered: '✅',
    cancelled: '❌',
    returned: '🔄'
  };

  const statusMessages: Record<string, string> = {
    pending: 'Your order is confirmed and waiting to be processed.',
    processing: 'Your order is being prepared for shipment.',
    shipped: 'Your order has been shipped and is on its way!',
    delivered: 'Your order has been delivered successfully.',
    cancelled: 'Your order has been cancelled.',
    returned: 'Your return request has been processed.'
  };

  const color = statusColors[order.orderStatus] || brand.primaryColor;
  const icon = statusIcons[order.orderStatus] || '📦';
  const message = statusMessages[order.orderStatus] || 'Your order status has been updated.';

  const itemsList = order.items.map((item: any) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">
        <img src="${item.image || ''}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
      </td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.quantity}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">₹${item.price}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Status Update - ${order.orderNumber}</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 0; background-color: #f4f4f4;">
      <div style="max-width: 600px; margin: 20px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        
        <!-- Header with Brand Color -->
        <div style="background: ${brand.primaryColor}; padding: 30px 20px; text-align: center;">
          ${brand.logo ? `<img src="${brand.logo}" alt="${brand.name}" style="max-height: 60px; margin-bottom: 15px;">` : ''}
          <h1 style="color: white; margin: 0; font-size: 24px;">Order Status Update</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 30px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <div style="font-size: 48px; margin-bottom: 10px;">${icon}</div>
            <h2 style="color: ${color}; margin: 0;">${order.orderStatus.toUpperCase()}</h2>
          </div>

          <p style="color: #555; font-size: 16px;">Dear <strong>${order.customer.name}</strong>,</p>
          
          <p style="color: #555; font-size: 16px;">${message}</p>

          <!-- Order Details Card -->
          <div style="background: #f9f9f9; border-radius: 10px; padding: 20px; margin: 30px 0; border-left: 4px solid ${color};">
            <h3 style="color: #333; margin-top: 0;">Order Summary</h3>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr>
                <td style="padding: 5px; color: #666;">Order Number:</td>
                <td style="padding: 5px; font-weight: bold;">${order.orderNumber}</td>
              </tr>
              <tr>
                <td style="padding: 5px; color: #666;">Order Date:</td>
                <td style="padding: 5px;">${new Date(order.createdAt).toLocaleDateString()}</td>
              </tr>
              <tr>
                <td style="padding: 5px; color: #666;">Total Amount:</td>
                <td style="padding: 5px; font-weight: bold; color: ${color};">₹${order.totalAmount}</td>
              </tr>
              ${order.trackingNumber ? `
              <tr>
                <td style="padding: 5px; color: #666;">Tracking Number:</td>
                <td style="padding: 5px; font-weight: bold;">${order.trackingNumber}</td>
              </tr>
              ` : ''}
            </table>

            <!-- Items Table -->
            <h4 style="color: #333; margin: 20px 0 10px;">Items in this order:</h4>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background: #f0f0f0;">
                  <th style="padding: 10px; text-align: left;">Product</th>
                  <th style="padding: 10px; text-align: left;">Name</th>
                  <th style="padding: 10px; text-align: left;">Qty</th>
                  <th style="padding: 10px; text-align: left;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList}
              </tbody>
            </table>
          </div>

          <!-- Shipping Address -->
          <div style="margin-top: 30px; padding: 20px; background: #f5f5f5; border-radius: 10px;">
            <h4 style="color: #333; margin: 0 0 10px;">Shipping Address</h4>
            <p style="color: #666; margin: 5px 0;">${order.customer.name}</p>
            <p style="color: #666; margin: 5px 0;">${order.customer.phone}</p>
            <p style="color: #666; margin: 5px 0;">${order.customer.address}</p>
          </div>

          <!-- Track Order Button -->
          <div style="text-align: center; margin: 40px 0;">
            <a href="https://${brand.domain}/orders/${order._id}" 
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
          <p style="margin: 5px 0;">© ${new Date().getFullYear()} ${brand.name}. All rights reserved.</p>
          <p style="margin: 5px 0;">
            <a href="https://${brand.domain}/contact" style="color: #999; text-decoration: none;">Contact Support</a>
            ${order.trackingNumber ? `| Tracking: ${order.trackingNumber}` : ''}
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};
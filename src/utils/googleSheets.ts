import { OrderData } from '../types';

// Google Sheets integration
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbyRhCmVddif3SMX8okWMJ8D7Bmkw8DWYiTpff7YEShzFGpuYYVleWx8dge1D_aYcuH0/exec';

export const submitOrder = async (orderData: OrderData): Promise<boolean> => {
  try {
    // Format the data for Google Sheets
    const formattedData = {
      timestamp: new Date().toISOString(),
      orderId: `LKM-${Date.now()}`,
      customerName: orderData.customerInfo.name,
      customerEmail: orderData.customerInfo.email,
      customerPhone: orderData.customerInfo.phone,
      customerAddress: `${orderData.customerInfo.address}, ${orderData.customerInfo.city}, ${orderData.customerInfo.zipCode}`,
      items: orderData.items.map(item => `${item.product.name} (Qty: ${item.quantity})`).join('; '),
      total: orderData.total,
      paymentMethod: 'Cash on Delivery'
    };

    // For demo purposes, we'll simulate the API call
    // In production, replace this with actual Google Sheets API call
    await fetch(GOOGLE_SHEETS_URL, {
  method: 'POST',
  mode: 'no-cors', // <--- important
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formattedData)
});


    console.log('Submitting order to Google Sheets:', formattedData);
    
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate success response
    return true;
  } catch (error) {
    console.error('Error submitting order:', error);
    return false;
  }
};
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, MapPin, User, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { submitOrder } from '../utils/googleSheets';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
}

const Checkout: React.FC<CheckoutProps> = ({ isOpen, onClose }) => {
  const { items, getTotal, clearCart } = useCart();
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: keyof CustomerInfo, value: string) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    const requiredFields: (keyof CustomerInfo)[] = ['name', 'email', 'phone', 'address', 'city', 'zipCode'];
    
    for (const field of requiredFields) {
      if (!customerInfo[field].trim()) {
        setError(`Please fill in the ${field} field`);
        return false;
      }
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerInfo.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    // Basic phone validation
    const phoneRegex = /^\d{10,}$/;
    if (!phoneRegex.test(customerInfo.phone.replace(/\D/g, ''))) {
      setError('Please enter a valid phone number');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const orderData = {
        items,
        total: getTotal(),
        customerInfo,
        orderDate: new Date().toISOString()
      };

      const success = await submitOrder(orderData);

      if (success) {
        setIsSuccess(true);
        clearCart();
        setTimeout(() => {
          onClose();
          setIsSuccess(false);
          setCustomerInfo({
            name: '',
            email: '',
            phone: '',
            address: '',
            city: '',
            zipCode: ''
          });
        }, 3000);
      } else {
        setError('Failed to submit order. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50"
          />

          {/* Checkout Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-[#1A1A1A] border-l border-[#2A2A2A] z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#2A2A2A]">
              <h2 className="text-[#E0E0E0] text-xl font-semibold flex items-center space-x-2">
                <CreditCard size={24} className="text-[#00D4FF]" />
                <span>Checkout</span>
              </h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-2 text-[#9CA3AF] hover:text-[#E0E0E0] transition-colors"
              >
                <X size={24} />
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {isSuccess ? (
                /* Success State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center h-full p-6"
                >
                  <div className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    >
                      <CheckCircle size={80} className="text-green-500 mx-auto mb-6" />
                    </motion.div>
                    <h3 className="text-[#E0E0E0] text-2xl font-bold mb-4">Order Placed Successfully!</h3>
                    <p className="text-[#9CA3AF] mb-6">
                      Thank you for your order. We'll contact you soon to confirm delivery details.
                    </p>
                    <div className="bg-[#2A2A2A] rounded-xl p-4">
                      <p className="text-[#00D4FF] font-semibold">Payment Method: Cash on Delivery</p>
                      <p className="text-[#9CA3AF] text-sm mt-2">
                        Your order total: <span className="text-[#E0E0E0] font-bold">${getTotal().toFixed(2)}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Checkout Form */
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  {/* Order Summary */}
                  <div className="bg-[#2A2A2A] rounded-xl p-4 border border-[#3A3A3A]">
                    <h3 className="text-[#E0E0E0] font-semibold mb-4">Order Summary</h3>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-[#9CA3AF]">
                            {item.product.name} × {item.quantity}
                          </span>
                          <span className="text-[#E0E0E0]">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                      <div className="border-t border-[#3A3A3A] pt-2 mt-2">
                        <div className="flex justify-between font-bold">
                          <span className="text-[#E0E0E0]">Total:</span>
                          <span className="text-[#00D4FF]">${getTotal().toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Customer Information */}
                  <div className="space-y-4">
                    <h3 className="text-[#E0E0E0] font-semibold flex items-center space-x-2">
                      <User size={20} className="text-[#00D4FF]" />
                      <span>Customer Information</span>
                    </h3>

                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-[#9CA3AF] text-sm mb-2">Full Name *</label>
                        <input
                          type="text"
                          value={customerInfo.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-3 text-[#E0E0E0] focus:border-[#00D4FF] focus:outline-none transition-colors"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label className="block text-[#9CA3AF] text-sm mb-2">Email *</label>
                        <input
                          type="email"
                          value={customerInfo.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-3 text-[#E0E0E0] focus:border-[#00D4FF] focus:outline-none transition-colors"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div>
                        <label className="block text-[#9CA3AF] text-sm mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          value={customerInfo.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-3 text-[#E0E0E0] focus:border-[#00D4FF] focus:outline-none transition-colors"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div className="space-y-4">
                    <h3 className="text-[#E0E0E0] font-semibold flex items-center space-x-2">
                      <MapPin size={20} className="text-[#00D4FF]" />
                      <span>Delivery Address</span>
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-[#9CA3AF] text-sm mb-2">Street Address *</label>
                        <input
                          type="text"
                          value={customerInfo.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-3 text-[#E0E0E0] focus:border-[#00D4FF] focus:outline-none transition-colors"
                          placeholder="Enter your street address"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[#9CA3AF] text-sm mb-2">City *</label>
                          <input
                            type="text"
                            value={customerInfo.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-3 text-[#E0E0E0] focus:border-[#00D4FF] focus:outline-none transition-colors"
                            placeholder="City"
                          />
                        </div>

                        <div>
                          <label className="block text-[#9CA3AF] text-sm mb-2">ZIP Code *</label>
                          <input
                            type="text"
                            value={customerInfo.zipCode}
                            onChange={(e) => handleInputChange('zipCode', e.target.value)}
                            className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-3 text-[#E0E0E0] focus:border-[#00D4FF] focus:outline-none transition-colors"
                            placeholder="ZIP"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="bg-[#2A2A2A] rounded-xl p-4 border border-[#00D4FF]/30">
                    <h3 className="text-[#E0E0E0] font-semibold mb-2">Payment Method</h3>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-8 bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">COD</span>
                      </div>
                      <div>
                        <p className="text-[#00D4FF] font-semibold">Cash on Delivery</p>
                        <p className="text-[#9CA3AF] text-sm">Pay when you receive your order</p>
                      </div>
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center space-x-2 text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl p-3"
                    >
                      <AlertCircle size={16} />
                      <span className="text-sm">{error}</span>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={!isSubmitting ? { 
                      scale: 1.02,
                      boxShadow: "0 0 30px rgba(0, 212, 255, 0.5)"
                    } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                      isSubmitting
                        ? 'bg-[#3A3A3A] text-[#9CA3AF] cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#00D4FF] to-[#0EA5E9] text-[#1A1A1A] hover:shadow-lg'
                    }`}
                  >
                    {isSubmitting ? 'Placing Order...' : 'Place Order'}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Checkout;
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, onCheckout }) => {
  const { items, updateQuantity, removeFromCart, getTotal } = useCart();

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

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#1A1A1A] border-l border-[#2A2A2A] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#2A2A2A]">
              <h2 className="text-[#E0E0E0] text-xl font-semibold flex items-center space-x-2">
                <ShoppingBag size={24} className="text-[#00D4FF]" />
                <span>Shopping Cart</span>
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

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag size={64} className="text-[#3A3A3A] mx-auto mb-4" />
                  <h3 className="text-[#9CA3AF] text-lg font-semibold mb-2">Your cart is empty</h3>
                  <p className="text-[#9CA3AF] text-sm">Add some products to get started</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-[#2A2A2A] rounded-xl p-4 border border-[#3A3A3A]"
                    >
                      <div className="flex items-start space-x-4">
                        {/* Product Image */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[#E0E0E0] font-semibold text-sm mb-1 truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-[#9CA3AF] text-xs mb-2 capitalize">
                            {item.product.category}
                          </p>
                          <div className="text-[#00D4FF] font-bold">
                            ${item.product.price}
                          </div>
                        </div>

                        {/* Remove Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 text-[#9CA3AF] hover:text-[#FF2E88] transition-colors"
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-3">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-[#3A3A3A] text-[#E0E0E0] flex items-center justify-center hover:bg-[#4A4A4A] transition-colors"
                          >
                            <Minus size={14} />
                          </motion.button>
                          <span className="text-[#E0E0E0] font-semibold w-8 text-center">
                            {item.quantity}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-[#00D4FF] text-[#1A1A1A] flex items-center justify-center hover:bg-[#00B4D8] transition-colors"
                          >
                            <Plus size={14} />
                          </motion.button>
                        </div>

                        <div className="text-[#E0E0E0] font-bold">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#2A2A2A]">
                {/* Total */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[#E0E0E0] text-lg font-semibold">Total:</span>
                  <span className="text-[#00D4FF] text-2xl font-bold">
                    ${getTotal().toFixed(2)}
                  </span>
                </div>

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 0 30px rgba(0, 212, 255, 0.5)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onCheckout}
                  className="w-full bg-gradient-to-r from-[#00D4FF] to-[#0EA5E9] text-[#1A1A1A] py-4 rounded-xl font-semibold text-lg transition-all duration-300"
                >
                  Proceed to Checkout
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
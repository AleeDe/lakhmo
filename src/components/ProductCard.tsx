import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group bg-[#2A2A2A] rounded-2xl overflow-hidden border border-[#3A3A3A] hover:border-[#00D4FF]/50 transition-all duration-300"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-[#00D4FF] rounded-full text-[#1A1A1A] hover:shadow-lg"
          >
            <Heart size={20} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className="p-3 bg-[#FF2E88] rounded-full text-white hover:shadow-lg"
          >
            <ShoppingCart size={20} />
          </motion.button>
        </div>

        {/* Price Badge */}
        {product.originalPrice && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] px-3 py-1 rounded-full text-white text-sm font-semibold">
            Save ${product.originalPrice - product.price}
          </div>
        )}

        {/* Stock Status */}
        <div className="absolute top-4 right-4">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            product.inStock 
              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
              : 'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        {/* Category */}
        <div className="text-[#00D4FF] text-sm font-medium mb-2 uppercase tracking-wide">
          {product.category}
        </div>

        {/* Name */}
        <h3 className="text-[#E0E0E0] text-xl font-semibold mb-2 line-clamp-2 group-hover:text-[#00D4FF] transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-[#9CA3AF] text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-[#3A3A3A]'
                }`}
              />
            ))}
          </div>
          <span className="text-[#9CA3AF] text-sm">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-[#E0E0E0] text-2xl font-bold">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-[#9CA3AF] text-lg line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
            product.inStock
              ? 'bg-gradient-to-r from-[#00D4FF] to-[#0EA5E9] text-[#1A1A1A] hover:shadow-lg hover:shadow-[#00D4FF]/25'
              : 'bg-[#3A3A3A] text-[#9CA3AF] cursor-not-allowed'
          }`}
        >
          <ShoppingCart size={18} />
          <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
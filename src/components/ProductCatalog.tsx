import React from 'react';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { Category } from '../types';
import ProductCard from './ProductCard';

const ProductCatalog: React.FC = () => {
  const {
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange
  } = useProducts();

  const categories: { value: Category; label: string }[] = [
    { value: 'all', label: 'All Products' },
    { value: 'fashion', label: 'Fashion' },
    { value: 'tech', label: 'Technology' },
    { value: 'gaming', label: 'Gaming' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'accessories', label: 'Accessories' },
  ];

  return (
    <section id="catalog" className="py-20 bg-[#1A1A1A]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#E0E0E0] mb-4">
            Premium <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] bg-clip-text text-transparent">Collection</span>
          </h2>
          <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto">
            Discover our carefully curated selection of premium products across multiple categories
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <motion.button
                  key={category.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                    selectedCategory === category.value
                      ? 'bg-gradient-to-r from-[#00D4FF] to-[#0EA5E9] text-[#1A1A1A] shadow-lg'
                      : 'bg-[#2A2A2A] text-[#9CA3AF] hover:text-[#00D4FF] hover:bg-[#3A3A3A]'
                  }`}
                >
                  {category.label}
                </motion.button>
              ))}
            </div>

            {/* Price Range Filter */}
            <div className="flex items-center space-x-4 bg-[#2A2A2A] rounded-xl p-4 min-w-[300px]">
              <SlidersHorizontal size={20} className="text-[#9CA3AF]" />
              <div className="flex-1">
                <label className="text-[#9CA3AF] text-sm mb-2 block">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <div className="flex space-x-4">
                  <input
                    type="range"
                    min="0"
                    max="1200"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="flex-1 accent-[#00D4FF]"
                  />
                  <input
                    type="range"
                    min="0"
                    max="1200"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1 accent-[#00D4FF]"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div className="text-[#9CA3AF]">
            Showing <span className="text-[#00D4FF] font-semibold">{filteredProducts.length}</span> products
            {selectedCategory !== 'all' && (
              <span> in <span className="text-[#FF2E88] font-semibold capitalize">{selectedCategory}</span></span>
            )}
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-20"
            >
              <Filter size={48} className="text-[#3A3A3A] mx-auto mb-4" />
              <h3 className="text-[#9CA3AF] text-xl font-semibold mb-2">No Products Found</h3>
              <p className="text-[#9CA3AF]">Try adjusting your filters to see more results</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;
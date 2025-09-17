import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

interface HeaderProps {
  onCartOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { getItemCount } = useCart();
  const { searchTerm, setSearchTerm } = useProducts();

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#catalog' },
    { name: 'Categories', href: '#catalog' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full bg-[#1A1A1A]/95 backdrop-blur-lg border-b border-[#2A2A2A] z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('#home')}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#00D4FF] to-[#FF2E88] rounded-lg"></div>
            <span className="text-2xl font-bold text-[#E0E0E0] tracking-tight">LAKHMO</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-[#9CA3AF] hover:text-[#00D4FF] transition-colors font-medium cursor-pointer"
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Desktop Search & Cart */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              {isSearchOpen ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 280, opacity: 1 }}
                  className="flex items-center"
                >
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-2 text-[#E0E0E0] placeholder-[#9CA3AF] focus:border-[#00D4FF] focus:outline-none"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        scrollToSection('#catalog');
                      }
                    }}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchTerm('');
                    }}
                    className="ml-2 p-2 text-[#9CA3AF] hover:text-[#00D4FF]"
                  >
                    <X size={20} />
                  </motion.button>
                </motion.div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-[#9CA3AF] hover:text-[#00D4FF] transition-colors"
                >
                  <Search size={20} />
                </motion.button>
              )}
            </div>

            {/* Cart */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartOpen}
              className="relative p-2 text-[#9CA3AF] hover:text-[#00D4FF] transition-colors"
            >
              <ShoppingCart size={20} />
              {getItemCount() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] rounded-full text-white text-xs flex items-center justify-center font-bold"
                >
                  {getItemCount()}
                </motion.span>
              )}
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#9CA3AF] hover:text-[#00D4FF]"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 py-4 border-t border-[#2A2A2A]"
          >
            {/* Mobile Search */}
            <div className="mb-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-xl px-4 py-2 text-[#E0E0E0] placeholder-[#9CA3AF] focus:border-[#00D4FF] focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    scrollToSection('#catalog');
                  }
                }}
              />
            </div>

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="block py-2 text-[#9CA3AF] hover:text-[#00D4FF] transition-colors font-medium w-full text-left"
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* Mobile Cart */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartOpen}
              className="flex items-center space-x-2 mt-4 p-3 bg-[#2A2A2A] rounded-xl text-[#E0E0E0] w-full justify-center"
            >
              <ShoppingCart size={20} />
              <span>Cart ({getItemCount()})</span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
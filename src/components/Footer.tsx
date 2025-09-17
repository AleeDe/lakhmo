import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Heart,
  ArrowRight
} from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = {
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Our Story', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
    ],
    support: [
      { name: 'Contact Us', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Shipping', href: '#' },
      { name: 'Returns', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR', href: '#' },
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
  ];

  return (
    <footer id="about" className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border-t border-[#2A2A2A]">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#E0E0E0] mb-4">
              About <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] bg-clip-text text-transparent">Lakhmo</span>
            </h2>
            <p className="text-[#9CA3AF] text-lg max-w-3xl mx-auto leading-relaxed">
              We are a premium e-commerce platform dedicated to bringing you the finest selection of luxury products. 
              From cutting-edge technology to high-end fashion, we curate only the best for discerning customers who 
              appreciate quality, innovation, and style.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#00D4FF] to-[#FF2E88] rounded-lg"></div>
                  <span className="text-2xl font-bold text-[#E0E0E0] tracking-tight">LAKHMO</span>
                </div>
                <p className="text-[#9CA3AF] leading-relaxed mb-6">
                  Discover premium fashion, cutting-edge technology, and luxury lifestyle products curated for the modern connoisseur. Experience luxury redefined.
                </p>
              </motion.div>

              {/* Newsletter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mb-6"
              >
                <h4 className="text-[#E0E0E0] font-semibold mb-3">Stay Updated</h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-[#2A2A2A] border border-[#3A3A3A] rounded-l-xl px-4 py-3 text-[#E0E0E0] placeholder-[#9CA3AF] focus:border-[#00D4FF] focus:outline-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-[#00D4FF] to-[#0EA5E9] px-6 py-3 rounded-r-xl text-[#1A1A1A] hover:shadow-lg transition-all"
                  >
                    <ArrowRight size={20} />
                  </motion.button>
                </div>
              </motion.div>

              {/* Contact Info */}
              <div id="contact" className="space-y-3">
                <h4 className="text-[#E0E0E0] font-semibold mb-3">Contact Us</h4>
                <div className="flex items-center space-x-3 text-[#9CA3AF]">
                  <Mail size={16} className="text-[#00D4FF]" />
                  <span>hello@lakhmo.com</span>
                </div>
                <div className="flex items-center space-x-3 text-[#9CA3AF]">
                  <Phone size={16} className="text-[#00D4FF]" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-[#9CA3AF]">
                  <MapPin size={16} className="text-[#00D4FF]" />
                  <span>New York, NY 10001</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-[#E0E0E0] font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-[#9CA3AF] hover:text-[#00D4FF] transition-colors"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Support Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-[#E0E0E0] font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-[#9CA3AF] hover:text-[#00D4FF] transition-colors"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h4 className="text-[#E0E0E0] font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-[#9CA3AF] hover:text-[#00D4FF] transition-colors"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-8 border-t border-[#2A2A2A]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-[#9CA3AF]">
              <span>© 2025 Lakhmo. Made with</span>
              <Heart size={16} className="text-[#FF2E88] fill-current" />
              <span>in New York</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 bg-[#2A2A2A] rounded-lg text-[#9CA3AF] hover:text-[#00D4FF] hover:bg-[#3A3A3A] transition-colors"
                    title={social.name}
                  >
                    <IconComponent size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
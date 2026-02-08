import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'Contact', path: '/contact' },
    { name: 'FAQ', path: '#' }
  ];

  return (
    <footer className="bg-[#001F3F] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <motion.img
                src="https://drive.google.com/file/d/19YAgcrsRBbuCPn0LVOLorxF5xe9XShQb/view?usp=share_link"
                alt="Aim One Trading Logo"
                className="h-6 md:h-8 object-contain"
                whileHover={{ scale: 1.05 }}
              />
              <span className="text-2xl font-bold text-[#D4AF37]">
                Aim One Trading
              </span>
            </Link>
            <p className="text-gray-300 mb-4">
              Qatar's premier luxury marketplace offering authentic products with fast local delivery and exceptional customer service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-lg font-semibold text-[#D4AF37] mb-4 block">
              Quick Links
            </span>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <span className="text-lg font-semibold text-[#D4AF37] mb-4 block">
              Customer Service
            </span>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/97450000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-[#25D366] transition-colors duration-300"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp Support</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@aimonetrading.qa"
                  className="flex items-center space-x-2 text-gray-300 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  <Mail size={18} />
                  <span>info@aimonetrading.qa</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+97450000000"
                  className="flex items-center space-x-2 text-gray-300 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  <Phone size={18} />
                  <span>+974 5000 0000</span>
                </a>
              </li>
              <li className="flex items-start space-x-2 text-gray-300">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Doha, Qatar</span>
              </li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <span className="text-lg font-semibold text-[#D4AF37] mb-4 block">
              Payment Methods
            </span>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="bg-white px-4 py-2 rounded-lg">
                  <span className="text-[#001F3F] font-semibold">Apple Pay</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white px-4 py-2 rounded-lg">
                  <span className="text-[#001F3F] font-semibold">MyFatoorah</span>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <span className="text-sm text-gray-400">Follow Us</span>
              <div className="flex space-x-4 mt-2">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  Instagram
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  Twitter
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Aim One Trading. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
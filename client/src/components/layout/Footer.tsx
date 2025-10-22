import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={footerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
        >
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src="/images/logo.png" 
                alt="SpeedyBites Logo" 
                className="h-8 w-8"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                SpeedyBites
              </span>
            </div>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              Delivering happiness to your doorstep with the fastest food delivery service in the city. Fresh, delicious, and always on time.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Youtube, href: '#' },
              ].map(({ icon: Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  className="p-2 bg-gray-800 hover:bg-orange-600 rounded-lg transition-colors duration-200 hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                'About Us',
                'Our Menu',
                'Special Offers',
                'Restaurant Partners',
                'Careers',
                'Help Center'
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm md:text-base text-gray-300 hover:text-orange-400 transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              {[
                'Food Delivery',
                'Grocery Delivery',
                'Corporate Catering',
                'Party Orders',
                'Gift Cards',
                'Mobile App'
              ].map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm md:text-base text-gray-300 hover:text-orange-400 transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm md:text-base text-gray-300">
                    123 Food Street, Jalandhar<br />
                    Punjab, India - 144001
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-orange-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-sm md:text-base text-gray-300 hover:text-orange-400 transition-colors duration-200">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-orange-400 flex-shrink-0" />
                <a href="mailto:hello@speedybites.com" className="text-sm md:text-base text-gray-300 hover:text-orange-400 transition-colors duration-200">
                  hello@speedybites.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock size={18} className="text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm md:text-base text-gray-300">
                    24/7 Delivery Service<br />
                    Customer Support: 9 AM - 11 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © 2025 SpeedyBites. All rights reserved. Made with ❤️ in India
            </p>
            <div className="flex flex-wrap items-center justify-center space-x-6 text-sm">
              {[
                'Privacy Policy',
                'Terms of Service',
                'Cookie Policy',
                'Refund Policy'
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-orange-400 transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

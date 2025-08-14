// components/Footer.js
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 mt-auto rounded-t-xl shadow-inner"> {/* mt-auto for sticky footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">MyStore</h3>
          <p className="text-sm">
            Your one-stop shop for the latest electronics, home appliances, and more.
            We strive to bring you the best products at the most competitive prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/about" className="text-sm hover:text-white transition-colors duration-200">About Us</a></li>
            <li><a href="/contact" className="text-sm hover:text-white transition-colors duration-200">Contact Us</a></li>
            <li><a href="/privacy" className="text-sm hover:text-white transition-colors duration-200">Privacy Policy</a></li>
            <li><a href="/terms" className="text-sm hover:text-white transition-colors duration-200">Terms of Service</a></li>
          </ul>
        </div>

        {/* Connect With Us */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Connect With Us</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Facebook size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Twitter size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Instagram size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Linkedin size={24} />
            </a>
          </div>
          <p className="text-sm mt-4">&copy; {new Date().getFullYear()} MyStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

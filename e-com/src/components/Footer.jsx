import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-6 px-6 md:px-16">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">
        
        {/* Brand Info */}
        <div>+
          <h2 className="text-2xl font-bold text-red-500 mb-4">zapto</h2>
          <p className="text-gray-400 text-sm mb-4">
            Powering Your World with the Best in Electronics.
          </p>
          <p className="text-sm">123 Electronics St, Style City, NY 10001</p>
          <p className="text-sm">Email: support@zapto.com</p>
          <p className="text-sm">Phone: (123) 456-7890</p>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Customer Service</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/contact" className="hover:text-red-400">Contact Us</Link></li>
            <li><Link to="/shipping" className="hover:text-red-400">Shipping & Returns</Link></li>
            <li><Link to="/faq" className="hover:text-red-400">FAQs</Link></li>
            <li><Link to="/orders" className="hover:text-red-400">Order Tracking</Link></li>
            <li><Link to="/size-guide" className="hover:text-red-400">Size Guide</Link></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <Link to="https://facebook.com" target="_blank" className="hover:text-red-400"><FaFacebookF /></Link>
            <Link to="https://instagram.com" target="_blank" className="hover:text-red-400"><FaInstagram /></Link>
            <Link to="https://twitter.com" target="_blank" className="hover:text-red-400"><FaTwitter /></Link>
            <Link to="https://pinterest.com" target="_blank" className="hover:text-red-400"><FaPinterestP /></Link>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Stay in the Loop</h3>
          <p className="text-sm mb-3">
            Subscribe to get special offers, free giveaways, and more.
          </p>
          <div className="flex items-center bg-white rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full px-3 py-2 text-gray-800 focus:outline-none"
            />
           
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-6 text-sm text-gray-500">
        <p>© 2025 <span className="text-red-500 font-semibold">zapto</span>. All rights reserved</p>
        <div className="flex space-x-4 mt-3 md:mt-0">
          <Link to="/privacy-policy" className="hover:text-red-400">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-red-400">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

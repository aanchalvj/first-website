import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Logo / Brand Name */}
          <div className="text-2xl font-bold tracking-wide text-blue-400">
            📸 PhotoSnap
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="/" className="hover:text-blue-400 transition">Home</a>
            <a href="/portfolio" className="hover:text-blue-400 transition">Portfolio</a>
            <a href="/about" className="hover:text-blue-400 transition">About</a>
            <a href="/contact" className="hover:text-blue-400 transition">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-5 text-xl">
            <a href="#" className="hover:text-blue-400 transition">📷</a>
            <a href="#" className="hover:text-blue-400 transition">📸</a>
            <a href="#" className="hover:text-blue-400 transition">🎥</a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Copyright */}
        <div className="text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} PhotoSnap by Aanchal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

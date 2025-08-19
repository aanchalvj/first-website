import { useState } from "react";
import { Link } from "react-router-dom"; // ✅ Required

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-gray-800">
            📸 PhotoSnap
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-black">Home</Link>
            <Link to="/portfolio" className="text-gray-700 hover:text-black">Portfolio</Link>
            <Link to="/about" className="text-gray-700 hover:text-black">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-black">Contact</Link>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 text-3xl focus:outline-none"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white shadow">
          <Link to="/" className="block text-gray-700 hover:text-black">Home</Link>
          <Link to="/portfolio" className="block text-gray-700 hover:text-black">Portfolio</Link>
          <Link to="/about" className="block text-gray-700 hover:text-black">About</Link>
          <Link to="/contact" className="block text-gray-700 hover:text-black">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

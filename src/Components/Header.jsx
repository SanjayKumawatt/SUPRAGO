import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import logo from "../assets/logo.png"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Navigation Links based on your image
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Software Services', path: '/services' },
    { name: 'Training Services', path: '/training' },
    { name: 'Career', path: '/Career' },
    { name: 'Programs', path: '/programs' },
    // { name: 'Events', path: '/events' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">

              <img src={logo} className="h-11" alt="logo" />

              {/* Text Logo */}
              <div className="flex flex-col leading-tight">
                {/* Company Name */}
                <span className="text-xl font-bold text-blue-900 tracking-tight">
                  SUPRAGO
                </span>

                {/* EDU line */}
                <span className="text-sm text-slate-600 font-medium hidden sm:block">
                  EDU TECH
                </span>
              </div>

            </Link>
          </div>


          {/* Desktop Navigation */}
          <nav className="hidden xl:flex space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-1 py-2 text-[15px] font-medium transition-colors duration-200 ${isActive ? 'text-blue-900' : 'text-slate-600 hover:text-blue-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {/* Framer Motion Underline for Active State */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-800 rounded-t-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden">
            <button
              onClick={toggleMenu}
              className="text-slate-600 hover:text-blue-900 focus:outline-none p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu (AnimatePresence for smooth slide in/out) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 shadow-inner">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-md text-base font-medium ${isActive
                      ? 'bg-blue-50 text-blue-900 border-l-4 border-blue-900'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-900'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
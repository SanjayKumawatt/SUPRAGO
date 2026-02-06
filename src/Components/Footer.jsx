import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <div className="text-2xl font-bold text-white tracking-tighter">
                <span className="text-blue-500">SUPRAGO</span>
                <span className="text-slate-500 text-sm ml-1 font-medium">EDU TECH</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-slate-500">
              Building smarter learning experiences through AI, technology, and practical skill development.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Software Services</Link></li>
              <li><Link to="/training" className="hover:text-blue-400 transition-colors">Training Programs</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3 & 4: Contact Info (Spanning 2 columns for better address readability) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-sm">Contact Information</h3>
            <ul className="space-y-6 text-sm">
              
              {/* Address */}
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Plot 50, K.no.79, Anjanadri Layout, Krishnarajapuram, <br />
                  Bangalore, Bangalore North, Karnataka, India, 560036.
                </span>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <a href="mailto:support@supragoedutech.in" className="hover:text-white transition-colors">
                  support@supragoedutech.in
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar: Copyright & Legal */}
      <div className="border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            
            <div className="text-slate-500 text-center md:text-left">
              &copy; {currentYear} SUPRAGO EDU TECH PRIVATE LIMITED. All rights reserved.
            </div>

            <div className="flex gap-6">
              <Link to="/privacy-policy" className="text-slate-500 hover:text-blue-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions" className="text-slate-500 hover:text-blue-400 transition-colors">
                Terms & Conditions
              </Link>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
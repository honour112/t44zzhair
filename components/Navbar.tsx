import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { NavItem } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems: NavItem[] = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Product', path: '/product' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
             <NavLink to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center text-brand-gold font-serif font-bold text-xl border-2 border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-green transition-colors">
                    T
                </div>
                <span className="font-serif font-bold text-2xl text-brand-green tracking-tight">T444z Hair Food</span>
             </NavLink>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 hover:text-brand-gold ${
                    isActive ? 'text-brand-green font-semibold' : 'text-gray-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/product">
                <button className="flex items-center gap-2 bg-brand-green text-white px-5 py-2 rounded-full hover:bg-emerald-900 transition-colors text-sm font-medium">
                <ShoppingBag className="w-4 h-4" />
                Shop Now
                </button>
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-brand-green focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-fade-in-down">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-3 rounded-md text-base font-medium ${
                    isActive
                      ? 'bg-emerald-50 text-brand-green'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-brand-green'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
             <NavLink to="/product" onClick={() => setIsOpen(false)} className="block w-full mt-4">
                <button className="w-full flex justify-center items-center gap-2 bg-brand-green text-white px-5 py-3 rounded-lg hover:bg-emerald-900 transition-colors text-base font-medium">
                <ShoppingBag className="w-4 h-4" />
                Shop Now
                </button>
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
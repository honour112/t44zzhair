import React from 'react';
import { NavLink } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-green text-white pt-16 pb-8 border-t border-emerald-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <div>
                <h3 className="font-serif text-3xl font-bold text-brand-gold mb-2">T444z</h3>
                <p className="text-emerald-400 text-sm font-medium tracking-widest uppercase">Hair Food</p>
            </div>
            <p className="text-emerald-100 text-sm leading-relaxed opacity-90">
              The premium choice for hair restoration. We are dedicated to providing natural, effective solutions for hair growth, volume, and scalp health.
            </p>
            <div className="flex gap-4">
                <a href="#" className="bg-emerald-800/50 p-2 rounded-full hover:bg-brand-gold hover:text-brand-green transition-all duration-300"><Instagram className="w-5 h-5"/></a>
                <a href="#" className="bg-emerald-800/50 p-2 rounded-full hover:bg-brand-gold hover:text-brand-green transition-all duration-300"><Facebook className="w-5 h-5"/></a>
                <a href="#" className="bg-emerald-800/50 p-2 rounded-full hover:bg-brand-gold hover:text-brand-green transition-all duration-300"><Twitter className="w-5 h-5"/></a>
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-brand-gold font-serif">Explore</h4>
            <ul className="space-y-3 text-sm text-emerald-100">
              <li><NavLink to="/" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">Home</NavLink></li>
              <li><NavLink to="/about" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">Our Story</NavLink></li>
              <li><NavLink to="/product" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">Shop Product</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">Contact Us</NavLink></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-brand-gold font-serif">Customer Care</h4>
            <ul className="space-y-3 text-sm text-emerald-100">
              <li><NavLink to="/contact" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">Shipping Info</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">Become a Distributor</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">Wholesale Inquiries</NavLink></li>
              <li><NavLink to="/product" className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block">FAQs</NavLink></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-brand-gold font-serif">Contact Us</h4>
            <div className="space-y-4 text-sm text-emerald-100">
              <a href="tel:+27636137393" className="flex items-start gap-3 hover:text-brand-gold transition-colors group">
                <Phone className="w-5 h-5 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>+27 63 613 7393<br/><span className="text-emerald-400 text-xs">Mon-Fri, 9am - 5pm</span></span>
              </a>
              <a href="mailto:info@t444z.com" className="flex items-center gap-3 hover:text-brand-gold transition-colors group">
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>info@t444z.com</span>
              </a>
               <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5" />
                <span>South Africa &<br/>Worldwide Shipping</span>
              </div>
            </div>
            
             <a href="https://wa.me/27636137393" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand-gold text-xs font-bold border border-emerald-700 px-4 py-2 rounded-full hover:bg-emerald-800 transition-colors">
                Chat on WhatsApp <ExternalLink className="w-3 h-3"/>
             </a>
          </div>
        </div>

        <div className="border-t border-emerald-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-emerald-400">
          <p>&copy; {new Date().getFullYear()} T444z Hair Food. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
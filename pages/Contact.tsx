import React from 'react';
import { Phone, MessageCircle, MapPin, Send, Clock, Mail } from 'lucide-react';
import Button from '../components/Button';

const Contact: React.FC = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-serif font-bold text-brand-green mb-4">Get in Touch</h1>
                <p className="text-gray-600 text-lg">
                    We’re here to help you start your hair growth journey. Whether you want to place an order, ask about becoming a distributor, or need advice, reach out to us.
                </p>
            </div>

            <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="bg-emerald-50 p-3 rounded-full text-brand-green shrink-0">
                        <Phone className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Call Us</h3>
                        <p className="text-gray-500 mb-2 text-sm">Speak directly to our team.</p>
                        <a href="tel:+27636137393" className="text-xl font-bold text-brand-gold hover:text-yellow-600 transition-colors">
                            +27 63 613 7393
                        </a>
                    </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="bg-emerald-50 p-3 rounded-full text-brand-green shrink-0">
                        <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">WhatsApp</h3>
                        <p className="text-gray-500 mb-2 text-sm">Fastest way to order & chat.</p>
                        <a href="https://wa.me/27636137393" target="_blank" rel="noreferrer" className="text-brand-green font-medium hover:underline inline-flex items-center gap-1">
                            Chat on WhatsApp &rarr;
                        </a>
                    </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="bg-emerald-50 p-3 rounded-full text-brand-green shrink-0">
                        <Mail className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Email</h3>
                        <p className="text-gray-500 mb-2 text-sm">For business inquiries.</p>
                        <a href="mailto:info@t444z.com" className="text-brand-green font-medium hover:underline">
                            info@t444z.com
                        </a>
                    </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="bg-emerald-50 p-3 rounded-full text-brand-green shrink-0">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Business Hours</h3>
                        <ul className="text-sm text-gray-500 space-y-1 mt-1">
                            <li className="flex justify-between w-40"><span>Mon - Fri:</span> <span>09:00 - 17:00</span></li>
                            <li className="flex justify-between w-40"><span>Saturday:</span> <span>09:00 - 13:00</span></li>
                            <li className="flex justify-between w-40"><span>Sunday:</span> <span>Closed</span></li>
                        </ul>
                    </div>
                </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-brand-light p-8 rounded-3xl border border-gray-100 shadow-sm h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a message</h2>
            <p className="text-gray-500 text-sm mb-6">Fill out the form below and we'll get back to you within 24 hours.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                        type="text" 
                        id="name" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-shadow bg-white"
                        placeholder="Your name"
                    />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input 
                        type="tel" 
                        id="phone" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-shadow bg-white"
                        placeholder="+27..."
                    />
                </div>
                 <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Inquiry Type</label>
                    <select 
                        id="subject"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-shadow bg-white text-gray-600"
                    >
                        <option>General Inquiry</option>
                        <option>Order Status</option>
                        <option>Distributor/Wholesale</option>
                        <option>Product Question</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea 
                        id="message" 
                        rows={4} 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-shadow bg-white"
                        placeholder="How can we help you?"
                    ></textarea>
                </div>
                <Button variant="primary" fullWidth type="submit" className="gap-2">
                    Send Message <Send className="w-4 h-4" />
                </Button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
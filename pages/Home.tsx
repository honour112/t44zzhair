import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Leaf, Users, Droplets, Sun, Sparkles, Instagram } from 'lucide-react';
import Button from '../components/Button';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-brand-green overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-gold opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-white opacity-5 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-32 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-800/50 border border-emerald-700 text-brand-gold text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3" />
                The Gold Standard in Hair Care
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
                Nourish Your Hair. <br />
                <span className="text-brand-gold">Restore Your Confidence.</span>
              </h1>
              <p className="text-lg text-emerald-100 max-w-lg">
                Experience the power of T444z Hair Food. A natural solution for hair growth, hairline restoration, and a healthy, dandruff-free scalp for both men and women.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/product">
                  <Button variant="primary" className="w-full sm:w-auto font-bold text-brand-green">
                    Shop Now <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="w-full sm:w-auto border-emerald-400 text-emerald-100 hover:bg-emerald-800 hover:text-white">
                    Contact Us
                  </Button>
                </Link>
              </div>

              <div className="pt-6 border-t border-emerald-800/50 mt-6 flex flex-wrap gap-x-8 gap-y-4">
                <div className="flex items-center gap-2">
                    <div className="flex text-brand-gold">
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                    </div>
                    <span className="text-emerald-100 text-sm">4.9/5 Rating</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-100 text-sm">
                    <Users className="w-4 h-4 text-emerald-400"/>
                    <span>10,000+ Happy Customers</span>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative aspect-square rounded-full border-4 border-brand-gold/30 p-4">
                 <img 
                   src="https://i.pinimg.com/736x/f2/5e/90/f25e902b792cccec6dc558e00d64501a.jpg" 
                   alt="Woman with healthy hair" 
                   className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white/10"
                 />
                 {/* Floating badge */}
                 <div className="absolute bottom-10 -left-6 bg-white p-4 rounded-xl shadow-lg max-w-xs transform rotate-2 hidden sm:block">
                    <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-2 rounded-full text-green-700">
                            <Leaf className="w-5 h-5"/>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Natural Care</p>
                            <p className="text-sm font-bold text-gray-800">Root Nourishment</p>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-serif font-bold text-gray-900">Why Choose T444z?</h2>
                <div className="h-1 w-20 bg-brand-gold mx-auto mt-4 rounded-full"></div>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">More than just a hair product, it's a complete hair restoration system designed for diverse hair needs.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { title: "Hair Growth", desc: "Stimulates dormant follicles to promote visible volume.", icon: <Leaf className="w-6 h-6"/> },
                    { title: "Hairline Restore", desc: "Targeted action for receding hairlines and balding spots.", icon: <ShieldCheck className="w-6 h-6"/> },
                    { title: "Dandruff Relief", desc: "Soothes itchy scalp and eliminates dry flakes effectively.", icon: <Droplets className="w-6 h-6"/> },
                    { title: "Men & Women", desc: "Formulated to work on all hair textures and genders.", icon: <Users className="w-6 h-6"/> },
                ].map((feature, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
                        <div className="w-12 h-12 bg-emerald-50 text-brand-green rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-green group-hover:text-white transition-colors">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Power of Nature Section */}
      <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-brand-green/5 rounded-3xl p-8 md:p-16">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                      <div className="order-2 md:order-1">
                           <div className="relative rounded-2xl overflow-hidden shadow-lg h-80 w-full">
                                <img src="https://picsum.photos/seed/ingredients/800/600" alt="Natural Ingredients" className="w-full h-full object-cover"/>
                                <div className="absolute inset-0 bg-brand-green/20"></div>
                           </div>
                      </div>
                      <div className="order-1 md:order-2 space-y-6">
                           <h2 className="text-3xl font-serif font-bold text-brand-green">Powered by Nature</h2>
                           <p className="text-gray-700 leading-relaxed">
                               We believe in the healing power of plants. T444z is formulated with a rich blend of natural extracts designed to penetrate deep into the scalp without harsh chemicals.
                           </p>
                           <ul className="space-y-4">
                               <li className="flex items-center gap-3">
                                   <div className="p-1 rounded-full bg-brand-gold/20 text-brand-earth"><Sun className="w-4 h-4"/></div>
                                   <span className="text-gray-800 font-medium">No Harmful Preservatives</span>
                               </li>
                               <li className="flex items-center gap-3">
                                   <div className="p-1 rounded-full bg-brand-gold/20 text-brand-earth"><Leaf className="w-4 h-4"/></div>
                                   <span className="text-gray-800 font-medium">Rich Plant Extracts</span>
                               </li>
                               <li className="flex items-center gap-3">
                                   <div className="p-1 rounded-full bg-brand-gold/20 text-brand-earth"><Droplets className="w-4 h-4"/></div>
                                   <span className="text-gray-800 font-medium">Deep Moisture Lock</span>
                               </li>
                           </ul>
                           <div className="pt-4">
                               <Link to="/about" className="text-brand-green font-bold hover:text-brand-gold transition-colors inline-flex items-center gap-2">
                                   Learn about our values <ArrowRight className="w-4 h-4"/>
                               </Link>
                           </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Gallery Section - Added More Images */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900">Celebrating Natural Beauty</h2>
              <p className="text-gray-600 mt-4">Embrace your crown with T444z.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative h-96 group rounded-2xl overflow-hidden shadow-md">
                 <img 
                    src="https://th.bing.com/th/id/OIP.9R6S1ldwv241C0Lf7UKokQHaHU?w=174&h=188&c=7&r=0&o=5&cb=ucfimg2&pid=1.7&ucfimg=1" 
                    alt="Natural Afro" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="text-white font-bold text-xl">Volume</p>
                 </div>
              </div>
               <div className="relative h-96 group rounded-2xl overflow-hidden shadow-md md:-mt-8">
                 <img 
                    src="https://th.bing.com/th/id/OIP.FvYZHYghaFjVAzur7HltcQHaE8?w=263&h=180&c=7&r=0&o=5&cb=ucfimg2&pid=1.7&ucfimg=1" 
                    alt="Protective Styles" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="text-white font-bold text-xl">Protection</p>
                 </div>
              </div>
               <div className="relative h-96 group rounded-2xl overflow-hidden shadow-md">
                 <img 
                    src="https://th.bing.com/th?id=OPEC.o6GFm4q01MM%2fLw474C474&w=200&h=220&rs=1&o=5&cb=ucfimg2&pid=21.1&ucfimg=1" 
                    alt="Defined Curls" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="text-white font-bold text-xl">Definition</p>
                 </div>
              </div>
           </div>
           
           <div className="text-center mt-12">
               <a href="https://instagram.com" className="inline-flex items-center gap-2 text-brand-green font-bold hover:text-brand-gold transition-colors">
                  <Instagram className="w-5 h-5" /> View more on Instagram
               </a>
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-light text-center border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-4xl font-serif font-bold text-brand-earth mb-6">Ready to start your journey?</h2>
              <p className="text-gray-600 mb-10 text-lg">Join thousands of satisfied customers who have reclaimed their confidence and hair health.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link to="/product">
                    <Button className="w-full sm:w-auto shadow-xl hover:shadow-2xl transform hover:-translate-y-1">Order T444z Now</Button>
                  </Link>
                  <a href="https://wa.me/27636137393" target="_blank" rel="noreferrer">
                    <Button variant="outline" className="w-full sm:w-auto border-brand-earth text-brand-earth hover:bg-brand-earth hover:text-white">
                        WhatsApp to Buy
                    </Button>
                  </a>
              </div>
          </div>
      </section>

    </div>
  );
};

export default Home;
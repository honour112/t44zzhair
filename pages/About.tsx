import React from 'react';
import { Heart, CheckCircle, Award, Sun, Users, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-10 pb-20">
      
      {/* Header */}
      <div className="bg-brand-green text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
             <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Story</h1>
             <p className="text-xl text-emerald-100 max-w-2xl mx-auto font-light">Founded on the belief that everyone deserves healthy, thriving hair.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6 text-gray-700">
                    <h2 className="text-3xl font-serif font-bold text-brand-green">Why T444z?</h2>
                    <p className="leading-relaxed text-lg">
                        T444z Hair Food was created out of a necessity for a product that truly works. Frustrated by products that offered empty promises, we set out to develop a formula that addresses the root causes of hair issues: scalp health, moisture retention, and follicle strength.
                    </p>
                    <p className="leading-relaxed">
                        Our formula is a labor of love, designed not just to style hair, but to feed it. Whether you are dealing with a receding hairline, dandruff, or breakage from styling stress, T444z is your partner in restoration.
                    </p>
                    
                    <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-brand-gold w-5 h-5" />
                            <span className="font-medium text-gray-900">Proven Results</span>
                        </div>
                         <div className="flex items-center gap-3">
                            <CheckCircle className="text-brand-gold w-5 h-5" />
                            <span className="font-medium text-gray-900">Natural Ingredients</span>
                        </div>
                         <div className="flex items-center gap-3">
                            <CheckCircle className="text-brand-gold w-5 h-5" />
                            <span className="font-medium text-gray-900">For Men & Women</span>
                        </div>
                         <div className="flex items-center gap-3">
                            <CheckCircle className="text-brand-gold w-5 h-5" />
                            <span className="font-medium text-gray-900">Scalp Care</span>
                        </div>
                    </div>
                </div>

                <div className="order-1 md:order-2 relative h-96">
                     <img 
                        src="https://i.postimg.cc/tJXqDyMq/IMG-20251213-WA0065.jpg" 
                        alt="Hair care application" 
                        className="w-full h-full object-cover rounded-xl shadow-lg transform md:rotate-2 hover:rotate-0 transition-transform duration-500"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-brand-gold text-brand-green p-6 rounded-xl shadow-lg hidden md:block">
                        <Heart className="w-8 h-8 mb-2" />
                        <p className="font-bold text-lg">Restoring <br/>Confidence</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900">Our Core Values</h2>
              <div className="h-1 w-16 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-brand-green hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-brand-green mb-6">
                      <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Integrity</h3>
                  <p className="text-gray-600">We believe in honest products. No hidden chemicals, no false promises. Just effective, natural care.</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-brand-gold hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-yellow-50 rounded-full flex items-center justify-center text-brand-gold mb-6">
                      <Sun className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Consistency</h3>
                  <p className="text-gray-600">Great hair takes time. We promote routine and patience as the true keys to long-term hair health.</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-brand-earth hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center text-brand-earth mb-6">
                      <Users className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Community</h3>
                  <p className="text-gray-600">We are more than a brand; we are a family of individuals celebrating our natural beauty together.</p>
              </div>
          </div>
      </div>

       <div className="max-w-4xl mx-auto px-4 mt-24 text-center">
            <Shield className="w-12 h-12 text-brand-green/20 mx-auto mb-6"/>
            <h3 className="text-2xl font-serif font-bold text-gray-800 mb-8">Our Mission</h3>
            <p className="text-xl text-gray-600 italic font-serif leading-relaxed">"To empower individuals to embrace their natural crown by providing effective, accessible, and high-quality hair care solutions that deliver tangible results."</p>
       </div>
    </div>
  );
};

export default About;
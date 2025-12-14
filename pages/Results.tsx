import React from 'react';
import { Quote, Camera, Instagram } from 'lucide-react';
import { Testimonial } from '../types';
import Button from '../components/Button';

const testimonials: Testimonial[] = [
  { id: 1, name: "Sarah M.", text: "I had lost hope with my edges after years of tight braiding. 3 months of T444z and my hairline is completely back! I'm in tears of joy.", rating: 5, role: "Verified Customer" },
  { id: 2, name: "David K.", text: "My beard was patchy and my scalp was always dry. This product fixed both. It's thick, so you don't need much. Worth every cent.", rating: 5, role: "Verified Customer" },
  { id: 3, name: "Thandiwe", text: "Best product for African hair. My afro is softer, fuller, and breaks way less. The growth is real if you are consistent.", rating: 5, role: "Verified Customer" },
  { id: 4, name: "Lerato P.", text: "Finally something that actually helps with dandruff. I saw a difference in 2 weeks. The smell is herbal and nice.", rating: 4, role: "Verified Customer" }
];

const Results: React.FC = () => {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-brand-green mb-4">Real People. Real Growth.</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">See the transformation stories from our community. Consistency is the key to unlocking these results.</p>
        </div>

        {/* Before & After Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100">
             <div className="flex gap-4 h-64 sm:h-80">
                <div className="flex-1 relative rounded-xl overflow-hidden group">
                    <img src="https://i.postimg.cc/tJXqDyMq/IMG-20251213-WA0065.jpg" alt="Before" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                    <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Day 1</div>
                </div>
                <div className="flex-1 relative rounded-xl overflow-hidden">
                    <img src="https://th.bing.com/th/id/OIP.9R6S1ldwv241C0Lf7UKokQHaHU?w=174&h=188&c=7&r=0&o=5&cb=ucfimg2&pid=1.7&ucfimg=1" alt="After" className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 left-2 bg-brand-green text-white text-xs px-2 py-1 rounded">Month 4</div>
                </div>
             </div>
             <div className="mt-4 text-center">
                 <p className="font-bold text-gray-800 text-lg">Hairline Restoration</p>
                 <p className="text-sm text-gray-500">Visible regrowth in temple areas</p>
             </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100">
             <div className="flex gap-4 h-64 sm:h-80">
                <div className="flex-1 relative rounded-xl overflow-hidden group">
                    <img src="https://th.bing.com/th/id/OIP.FvYZHYghaFjVAzur7HltcQHaE8?w=263&h=180&c=7&r=0&o=5&cb=ucfimg2&pid=1.7&ucfimg=1" alt="Before" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                     <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Day 1</div>
                </div>
                <div className="flex-1 relative rounded-xl overflow-hidden">
                    <img src="https://i.postimg.cc/tJXqDyMq/IMG-20251213-WA0065.jpg" alt="After" className="w-full h-full object-cover" />
                     <div className="absolute bottom-2 left-2 bg-brand-green text-white text-xs px-2 py-1 rounded">Month 6</div>
                </div>
             </div>
             <div className="mt-4 text-center">
                 <p className="font-bold text-gray-800 text-lg">Volume & Thickness</p>
                 <p className="text-sm text-gray-500">Increased density and reduced breakage</p>
             </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-brand-light py-20 px-4 -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-serif font-bold text-center mb-12 text-gray-800">What Our Customers Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((t) => (
                        <div key={t.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                            <Quote className="w-8 h-8 text-brand-gold/40 mb-4" />
                            <p className="text-gray-600 text-sm mb-6 leading-relaxed">"{t.text}"</p>
                            <div className="flex items-center justify-between border-t pt-4 border-gray-100">
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                                    <p className="text-xs text-brand-green">{t.role}</p>
                                </div>
                                <div className="flex text-yellow-400 text-xs">
                                    {'★'.repeat(t.rating)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Join Community CTA */}
        <div className="mt-20 bg-emerald-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <div className="inline-block p-4 rounded-full bg-white/10 mb-2">
                    <Camera className="w-8 h-8 text-brand-gold"/>
                </div>
                <h2 className="text-3xl font-serif font-bold">Share Your Journey</h2>
                <p className="text-emerald-100 text-lg">
                    We love seeing your progress! Tag us in your before & after photos for a chance to be featured on our page and win a free jar.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                    <a href="https://instagram.com" target="_blank" rel="noreferrer">
                        <Button variant="primary" className="gap-2">
                            <Instagram className="w-5 h-5"/> Follow on Instagram
                        </Button>
                    </a>
                </div>
                <p className="text-sm text-emerald-300 mt-4">#T444zJourney #HealthyHair</p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Results;
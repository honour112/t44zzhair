import React from 'react';
import { Phone, Star, ChevronDown, HelpCircle, Quote, ShoppingBag, Droplets, Sparkles, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import { Testimonial } from '../types';

interface ProductItem {
  id: string;
  name: string;
  price: string;
  size: string;
  description: string;
  instructions?: string;
  image: string;
  highlight: string;
}

const products: ProductItem[] = [
  {
    id: 'hairfood',
    name: 'T444Z Hair Food',
    price: 'R570',
    size: '150g',
    description: 'A revolutionary scalp treatment designed to stimulate healthy hair growth. Suitable for men, women, and children. It helps nourish the scalp, reduce hair damage, and promote stronger, healthier hair.',
    highlight: 'Best Seller',
    image: 'https://i.postimg.cc/YSMttttq/IMG_20251213_WA0064.jpg'
  },
  {
    id: 'shampoo',
    name: 'T444Z Detox Cleanse Shampoo',
    price: 'R469',
    size: '250ml',
    description: 'Deeply cleanses the scalp without stripping natural oils and moisture. Leaves hair soft, tangle-free, and clean. Prepares hair effectively before applying conditioner and helps reduce shedding.',
    highlight: 'Deep Cleanse',
    image: 'https://i.postimg.cc/fL5LGJXT/IMG_20251213_WA0066.jpg'
  },
  {
    id: 'conditioner',
    name: 'T444Z Argan Therapy Conditioner',
    price: 'R469',
    size: '250ml',
    description: 'Enriched with Argan oil to lock in moisture. Leaves hair tangle-free and shiny. Specifically formulated to prevent shedding during blow drying and protect dry, damaged hair.',
    highlight: 'Moisture Lock',
    image: 'https://i.postimg.cc/fL5LGJXT/IMG_20251213_WA0066.jpg'
  },
  {
    id: 'moisturiser',
    name: 'T444Z Moisturiser',
    price: 'R489',
    size: '200ml',
    description: 'A lightweight cream solution made to hydrate and detangle dry, thirsty hair. Improves manageability and softness. Key ingredients include Aloe Vera, Castor Oil, Shea Butter, Coconut Oil, and Avocado Oil.',
    instructions: 'Apply 10ml–47ml depending on hair length and style as needed.',
    highlight: 'Daily Hydration',
    image: 'https://i.postimg.cc/mgV5F4QN/IMG_20251214_WA0020.jpg'
  }
];

const testimonials: Testimonial[] = [
    { id: 1, name: "Sarah M.", text: "I had lost hope with my edges after years of tight braiding. 3 months of T444z and my hairline is completely back! I'm in tears of joy.", rating: 5, role: "Verified Customer" },
    { id: 2, name: "David K.", text: "My beard was patchy and my scalp was always dry. This product fixed both. It's thick, so you don't need much. Worth every cent.", rating: 5, role: "Verified Customer" },
    { id: 3, name: "Thandiwe", text: "Best product for African hair. My afro is softer, fuller, and breaks way less. The growth is real if you are consistent.", rating: 5, role: "Verified Customer" },
    { id: 4, name: "Lerato P.", text: "Finally something that actually helps with dandruff. I saw a difference in 2 weeks. The smell is herbal and nice.", rating: 4, role: "Verified Customer" }
  ];

const Product: React.FC = () => {
    const getWhatsAppLink = (productName: string) => {
        const message = `Hi, I would like to order the ${productName}.`;
        return `https://wa.me/27636137393?text=${encodeURIComponent(message)}`;
    };

  return (
    <div className="py-12 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Shop Our Collection</h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Premium hair care solutions formulated with natural ingredients. From cleansing to treatment, we have everything your hair needs to thrive.
            </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-24">
            {products.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row hover:shadow-lg transition-shadow duration-300">
                    {/* Image */}
                    <div className="md:w-2/5 bg-gray-50 relative group">
                        <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4 bg-brand-green text-brand-gold text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                            {product.highlight}
                        </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-8 flex flex-col justify-center flex-1">
                        <div className="flex justify-between items-start mb-2">
                             <h2 className="text-2xl font-serif font-bold text-gray-900">{product.name}</h2>
                        </div>
                        <div className="flex items-center gap-2 mb-4">
                             <span className="text-xl font-bold text-brand-green">{product.price}</span>
                             <span className="text-sm text-gray-400">|</span>
                             <span className="text-sm text-gray-500 font-medium">{product.size}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 mb-6">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} className="w-4 h-4 text-brand-gold fill-current" />
                            ))}
                            <span className="text-xs text-gray-400 ml-2">(Verified)</span>
                        </div>

                        <div className="mb-6 flex-grow">
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                {product.description}
                            </p>
                            {product.instructions && (
                                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                    <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">How to Use</p>
                                    <p className="text-gray-600 text-sm italic">{product.instructions}</p>
                                </div>
                            )}
                        </div>

                        <div className="mt-auto space-y-3">
                            <a href={getWhatsAppLink(product.name)} target="_blank" rel="noreferrer">
                                <Button fullWidth className="gap-2 shadow-md">
                                    <ShoppingBag className="w-4 h-4" /> Order Now
                                </Button>
                            </a>
                            <a href="tel:+27636137393">
                                <Button variant="outline" fullWidth className="gap-2 text-sm py-2">
                                    <Phone className="w-4 h-4" /> Call to Buy
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* The T444z Routine Section */}
        <div className="mb-24">
             <div className="text-center mb-12">
                <h2 className="text-3xl font-serif font-bold text-brand-green">The Healthy Hair Routine</h2>
                <div className="h-1 w-20 bg-brand-gold mx-auto mt-4 rounded-full"></div>
                <p className="mt-4 text-gray-600">For best results, follow our complete care system.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                 {/* Step 1 */}
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 text-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Droplets className="w-20 h-20 text-brand-green"/>
                    </div>
                    <div className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">1</div>
                    <h3 className="font-bold text-gray-900 mb-2">Cleanse</h3>
                    <p className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-3">Detox Shampoo</p>
                    <p className="text-gray-600 text-sm">Deeply cleanse scalp to remove buildup without stripping natural oils. Prepares hair for moisture.</p>
                 </div>

                 {/* Step 2 */}
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 text-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Sparkles className="w-20 h-20 text-brand-green"/>
                    </div>
                    <div className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">2</div>
                    <h3 className="font-bold text-gray-900 mb-2">Condition</h3>
                    <p className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-3">Argan Conditioner</p>
                    <p className="text-gray-600 text-sm">Lock in moisture immediately after washing. Leaves hair tangle-free and reduces shedding.</p>
                 </div>

                 {/* Step 3 */}
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 text-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Droplets className="w-20 h-20 text-brand-green"/>
                    </div>
                    <div className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">3</div>
                    <h3 className="font-bold text-gray-900 mb-2">Hydrate</h3>
                    <p className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-3">Moisturiser</p>
                    <p className="text-gray-600 text-sm">Apply the lightweight cream to detangle and soften dry hair. Use 10ml–47ml depending on length.</p>
                 </div>

                 {/* Step 4 */}
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 text-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <ShieldCheck className="w-20 h-20 text-brand-green"/>
                    </div>
                    <div className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">4</div>
                    <h3 className="font-bold text-gray-900 mb-2">Treat</h3>
                    <p className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-3">Hair Food</p>
                    <p className="text-gray-600 text-sm">Massage the Hair Food into the scalp to stimulate growth and seal the deal. Focus on thinning areas.</p>
                 </div>
            </div>
        </div>

        {/* Testimonials Grid */}
        <div className="mb-20">
             <div className="text-center mb-10">
                <h2 className="text-2xl font-serif font-bold text-gray-900">What Our Customers Say</h2>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {testimonials.map((t) => (
                    <div key={t.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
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

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center justify-center gap-2">
                    <HelpCircle className="w-6 h-6 text-brand-gold"/> Common Questions
                </h2>
            </div>
            
            <div className="space-y-4">
                {[
                    { q: "How long does one jar last?", a: "Depending on usage frequency and the size of the area being treated, a single jar typically lasts between 1 to 2 months. Remember, you only need a small amount." },
                    { q: "Can I use T444z on relaxed or chemically treated hair?", a: "Yes! T444z is excellent for chemically treated hair as it helps to strengthen the hair shaft and prevent breakage often caused by relaxers and dyes." },
                    { q: "Is it suitable for men with beard patches?", a: "Absolutely. Many men use T444z to fill in patchy beards and improve overall beard density and health." },
                    { q: "Is this product safe for children?", a: "T444z is made from natural ingredients and is generally safe for children. However, we always recommend doing a small patch test first." },
                    { q: "Do you ship internationally?", a: "Yes, we offer worldwide shipping. Shipping costs and times vary depending on your location. Contact us via WhatsApp for a quote." }
                ].map((faq, i) => (
                    <details key={i} className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <summary className="flex justify-between items-center p-5 cursor-pointer list-none font-medium text-gray-800 hover:bg-gray-50 transition-colors">
                            {faq.q}
                            <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform"/>
                        </summary>
                        <div className="px-5 pb-5 pt-0 text-gray-600 text-sm leading-relaxed">
                            {faq.a}
                        </div>
                    </details>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Product;
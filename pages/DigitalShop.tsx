
import React from 'react';
import { DIGITAL_PRODUCTS, Icons } from '../constants';

const DigitalShop: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-700 to-indigo-900 rounded-[3rem] p-12 md:p-20 text-white mb-20 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Elevate Your Workflow</h1>
            <p className="text-lg md:text-xl text-indigo-100 mb-10 opacity-90 leading-relaxed">
              Premium downloadable templates, trackers, and resources designed to help you organize your life and business efficiently.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[...Array(4)].map((_, i) => (
                  <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-indigo-700" alt="user" />
                ))}
              </div>
              <p className="text-sm font-medium">Joined by 5,000+ creators</p>
            </div>
          </div>
          
          <div className="absolute top-1/2 right-20 -translate-y-1/2 hidden xl:block">
            <div className="w-72 h-72 bg-white/10 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm animate-pulse">
               <svg className="w-32 h-32 text-indigo-300 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Categories Sidebar */}
          <aside className="w-full lg:w-64 space-y-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Categories</h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {['All Products', 'Templates', 'Trackers', 'E-books', 'Sheets'].map((cat) => (
                  <button key={cat} className={`text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${cat === 'All Products' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-slate-900 mb-3">Newsletter</h4>
              <p className="text-xs text-slate-500 mb-4">Get discount codes and freebies every week.</p>
              <input type="email" placeholder="Email address" className="w-full text-xs p-3 bg-slate-50 border-none rounded-lg mb-3 outline-none focus:ring-1 focus:ring-indigo-600" />
              <button className="w-full text-xs bg-slate-900 text-white p-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">Join Now</button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {DIGITAL_PRODUCTS.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col group">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-indigo-700 shadow-sm">INSTANT DOWNLOAD</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{product.title}</h3>
                    <p className="text-slate-500 text-sm mb-6 flex-1">{product.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Price</span>
                        <span className="text-2xl font-black text-slate-900">₹{product.price}</span>
                      </div>
                      <button className="bg-indigo-600 text-white p-4 rounded-2xl hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-200">
                        <Icons.ShoppingCart />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalShop;

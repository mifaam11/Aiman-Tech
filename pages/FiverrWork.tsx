
import React from 'react';
import { FIVERR_PORTFOLIO, Icons } from '../constants';

const FiverrWork: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="flex-1">
            <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              Freelance Expert
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Professional Services on Fiverr</h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We provide high-quality digital craftsmanship for global clients. Our expertise ranges from high-speed bilingual typing to modern full-stack web development.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold">Bilingual Typing</h4>
                  <p className="text-sm text-slate-500">99.9% Accuracy in Hindi & English</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold">Web Development</h4>
                  <p className="text-sm text-slate-500">React, Next.js, and Node Specialists</p>
                </div>
              </div>
            </div>
            <a href="https://fiverr.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-all shadow-lg">
              Visit Fiverr Profile <Icons.ArrowRight />
            </a>
          </div>
          <div className="flex-1 w-full max-w-lg">
            <div className="relative">
              <img src="https://picsum.photos/seed/tech/600/600" alt="Tech Setup" className="rounded-3xl shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[200px]">
                <div className="flex items-center gap-1 text-amber-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-xs font-bold text-slate-900">5.0 Star Feedback</p>
                <p className="text-[10px] text-slate-500">Based on 150+ reviews</p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Portfolio Samples</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FIVERR_PORTFOLIO.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-2xl bg-slate-900">
              <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent p-6 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">{item.category}</span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FiverrWork;

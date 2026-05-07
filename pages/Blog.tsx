
import React from 'react';
import { BLOG_POSTS, Icons } from '../constants';

const Blog: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Our Blog</h1>
          <p className="text-lg text-slate-600 mb-16 max-w-2xl">Insightful articles about technology, productivity, and navigating government digital services.</p>
          
          <div className="space-y-16">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="flex flex-col lg:flex-row gap-10 items-center bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500">
                <div className="w-full lg:w-2/5 aspect-[4/3] rounded-3xl overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="w-full lg:w-3/5">
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest">
                    <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">{post.date}</span>
                    <span>•</span>
                    <span>By {post.author}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 hover:text-indigo-600 cursor-pointer transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-slate-500 mb-8 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <button className="flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all underline underline-offset-4">
                    Read Story <Icons.ArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Want more updates?</h3>
            <div className="inline-flex flex-col sm:flex-row gap-4 w-full max-w-md">
              <input type="email" placeholder="Enter your email" className="bg-white border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-600 flex-1 shadow-sm" />
              <button className="bg-indigo-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;

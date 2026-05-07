
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, DIGITAL_PRODUCTS, JOB_ALERTS, BLOG_POSTS, Icons } from '../constants';

const Hero = () => (
  <section className="relative overflow-hidden bg-slate-50 pt-16 pb-20 lg:pt-24 lg:pb-28">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
          Your One-Stop Solution for <span className="text-indigo-600">Government Services</span> & Digital Products
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
          From Aadhar to Web Development, we provide professional assistance for all your technical and administrative needs. Fast, reliable, and trusted by thousands.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/services" className="inline-flex items-center justify-center bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Explore Services
          </Link>
          <Link to="/shop" className="inline-flex items-center justify-center bg-white text-indigo-700 border-2 border-indigo-100 px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-50 transition-all transform hover:-translate-y-1">
            Buy Digital Products
          </Link>
        </div>
      </div>
    </div>
    
    {/* Decorative Elements */}
    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    <div className="absolute bottom-0 right-1/4 -mb-20 w-80 h-80 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>
  </section>
);

const FeatureGrid = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Core Services</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">We provide a wide range of administrative and technical solutions to help you save time and effort.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES.slice(0, 4).map((service) => (
          <div key={service.id} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:bg-white hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
              {/* Simple Icon Placeholders */}
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              {service.description}
            </p>
            <Link to="/services" className="text-indigo-600 font-semibold text-sm inline-flex items-center group-hover:translate-x-1 transition-transform">
              Learn More <Icons.ChevronRight />
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link to="/services" className="inline-flex items-center text-indigo-600 font-bold hover:underline">
          View all {SERVICES.length} services <Icons.ArrowRight />
        </Link>
      </div>
    </div>
  </section>
);

const ShopPreview = () => (
  <section className="py-20 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Digital Shop Highlights</h2>
          <p className="text-slate-600 max-w-xl">Boost your productivity with our hand-crafted templates and tools.</p>
        </div>
        <Link to="/shop" className="mt-6 md:mt-0 bg-indigo-600 text-white px-6 py-2 rounded-full font-medium hover:bg-indigo-700 transition-colors">
          Browse Shop
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {DIGITAL_PRODUCTS.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-100">
            <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-2">{product.title}</h3>
              <p className="text-slate-500 text-sm mb-4">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-indigo-600">₹{product.price}</span>
                <button className="flex items-center text-sm font-semibold bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors">
                  <Icons.ShoppingCart /> Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BlogPreview = () => (
  <section className="py-20 bg-slate-50 border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Latest Blog Articles</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">Stay informed with our latest guides and technical insights to help you navigate digital services.</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.slice(0, 3).map((post) => (
          <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group border border-slate-100">
            <div className="relative overflow-hidden aspect-video">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-indigo-700 shadow-sm uppercase tracking-wider">
                  Tech Tips
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                <Icons.Calendar />
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.author}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-slate-500 text-sm mb-6 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="mt-auto">
                <Link to="/blog" className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm hover:underline">
                  Read More <Icons.ArrowRight />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link to="/blog" className="inline-flex items-center justify-center bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-md">
          View All Articles
        </Link>
      </div>
    </div>
  </section>
);

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <FeatureGrid />
      <ShopPreview />
      
      {/* Job Alerts Quick Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Latest Job Alerts & Schemes</h2>
                <div className="space-y-6">
                  {JOB_ALERTS.slice(0, 2).map((alert) => (
                    <div key={alert.id} className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${alert.type === 'job' ? 'bg-green-500' : 'bg-amber-500'}`}>
                          {alert.type}
                        </span>
                        <span className="text-white/60 text-xs">{alert.date}</span>
                      </div>
                      <h4 className="font-bold text-lg mb-2">{alert.title}</h4>
                      <Link to="/jobs" className="text-indigo-300 text-sm font-semibold hover:text-indigo-200 inline-flex items-center">
                        Read Details <Icons.ChevronRight />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0 bg-white rounded-2xl p-8 text-slate-900 max-w-sm w-full">
                <h3 className="text-xl font-bold mb-4">Need Help Applying?</h3>
                <p className="text-slate-600 text-sm mb-6">Our experts can handle the entire application process for you. Zero mistakes, high success rate.</p>
                <Link to="/contact" className="block w-full text-center bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                  Contact Now
                </Link>
              </div>
            </div>
            
            {/* Background pattern */}
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="100" fill="white"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* New Blog Section on Home page */}
      <BlogPreview />
    </div>
  );
};

export default Home;

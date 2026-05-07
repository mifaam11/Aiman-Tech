
import React from 'react';
import { JOB_ALERTS, Icons } from '../constants';

const JobsSchemes: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Stay Updated</h1>
          <p className="text-lg text-slate-600">The latest Sarkari Result, Central & State Job notifications, and Government Scheme updates in one place.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-10">
            {JOB_ALERTS.map((alert) => (
              <article key={alert.id} className="group border-b border-slate-100 pb-10 flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 w-20 h-20 bg-indigo-50 rounded-2xl flex flex-col items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <span className="text-xl font-bold leading-none">{alert.date.split(' ')[1].replace(',', '')}</span>
                  <span className="text-[10px] uppercase font-bold mt-1 opacity-70">{alert.date.split(' ')[0]}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${alert.type === 'job' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {alert.type} Notification
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors leading-tight">
                    {alert.title}
                  </h2>
                  <p className="text-slate-500 mb-6 leading-relaxed">
                    {alert.description}
                  </p>
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-indigo-600 font-bold text-sm hover:underline">
                      Read Full Details <Icons.ArrowRight />
                    </button>
                    <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                    </button>
                  </div>
                </div>
              </article>
            ))}
            
            <button className="w-full py-4 border-2 border-dashed border-slate-200 text-slate-400 rounded-2xl font-bold hover:border-indigo-200 hover:text-indigo-600 transition-all">
              Load More Notifications
            </button>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Search Alerts</h3>
              <div className="relative mb-8">
                <input type="text" placeholder="Search vacancies..." className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-600 outline-none pr-10" />
                <div className="absolute right-3 top-3 text-slate-400">
                  <Icons.Search />
                </div>
              </div>
              
              <h4 className="font-bold text-slate-900 mb-4">Trending Tags</h4>
              <div className="flex flex-wrap gap-2">
                {['SSC', 'Bank', 'Railway', 'UPSC', 'Defence', 'State PSC', 'Scholarship', 'PM-Kisan'].map(tag => (
                  <span key={tag} className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-xs font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer transition-colors">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-indigo-600 p-8 text-white shadow-xl group">
               <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-4">Urgent Application?</h3>
                 <p className="text-indigo-100 text-sm mb-6 opacity-80">Don't miss the deadline. Send us your details and we will apply for you instantly.</p>
                 <button className="bg-white text-indigo-600 font-bold px-6 py-3 rounded-xl w-full hover:shadow-lg transition-all transform group-hover:-translate-y-1">
                   WhatsApp Support
                 </button>
               </div>
               <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-4 translate-y-4">
                 <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M20.52 3.48A11.93 11.93 0 0012 0C5.38 0 0 5.38 0 12c0 2.12.55 4.18 1.61 6L0 24l6.19-1.62A11.93 11.93 0 0012 24c6.62 0 12-5.38 12-12 0-3.21-1.25-6.22-3.48-8.52zm-8.52 18.49c-1.89 0-3.74-.51-5.35-1.46l-.38-.23-3.67.96.98-3.58-.25-.4a10.02 10.02 0 01-1.53-5.26c0-5.52 4.49-10.01 10.02-10.01 2.68 0 5.19 1.04 7.08 2.93a9.92 9.92 0 012.93 7.08c0 5.52-4.49 10.01-10.02 10.01zm5.49-7.5c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.5-1.79-1.68-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.6-.49-.51-.68-.52h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.15 4.56.72.31 1.28.5 1.71.64.72.23 1.38.2 1.9.12.58-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.07-.13-.28-.2-.58-.35z"/></svg>
               </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default JobsSchemes;

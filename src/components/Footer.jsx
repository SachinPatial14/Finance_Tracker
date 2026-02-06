import React from 'react';
import { 
  Twitter, 
  Linkedin, 
  Instagram, 
  Facebook,
  ShieldCheck, 
  Send 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#5244e6] text-white overflow-hidden mt-20">
      <style>
        {`
          @keyframes swing {
            0% { transform: rotate(0deg); }
            20% { transform: rotate(15deg); }
            40% { transform: rotate(-10deg); }
            60% { transform: rotate(5deg); }
            80% { transform: rotate(-5deg); }
            100% { transform: rotate(0deg); }
          }
          .hover-swing:hover {
            animation: swing 0.6s ease;
          }
        `}
      </style>

      <div className="relative px-6 py-16 md:px-12 lg:px-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-900/20 rounded-full -ml-48 -mb-48 blur-3xl pointer-events-none" />

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 relative z-10">
          
          {/* Brand Section */}
          <div className="flex-1 space-y-8">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#5244e6] shadow-2xl hover-swing">
                <span className="text-4xl font-black">$</span>
              </div>
              <div>
                <h3 className="text-3xl font-black leading-tight tracking-tighter">
                  FINANCE <br /> TRACKER
                </h3>
                <p className="text-indigo-200 text-xs font-bold uppercase tracking-[0.3em] mt-1">
                  Secure Your Wealth
                </p>
              </div>
            </div>
            <p className="text-indigo-100/80 font-medium text-base leading-relaxed max-w-sm">
              Smart money management for the modern era. Join over 50,000+ users tracking their financial future today.
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-12 sm:gap-16 lg:gap-24">
            <div className="space-y-8">
              <h4 className="text-white font-black text-xl tracking-tight border-b-2 border-white/10 pb-3 inline-block">Platform</h4>
              <ul className="space-y-5">
                {['Dashboard', 'Investments', 'Budgeting', 'Reports'].map((item) => (
                  <li key={item}>
                    <a href={`/${item.toLowerCase()}`} className="text-indigo-100/70 hover:text-white font-bold text-base transition-all flex items-center gap-3 group">
                      <span className="w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-all group-hover:scale-125"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-white font-black text-xl tracking-tight border-b-2 border-white/10 pb-3 inline-block">Support</h4>
              <ul className="space-y-5">
                {['Help Center', 'Contact Us', 'Privacy Policy', 'Security'].map((item) => (
                  <li key={item}>
                    <a href={`/${item.toLowerCase().replace(/ /g, '-')}`} className="text-indigo-100/70 hover:text-white font-bold text-base transition-all flex items-center gap-3 group">
                      <span className="w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-all group-hover:scale-125"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="flex-1 space-y-10 lg:max-w-md">
            <div className="space-y-5">
              <h4 className="text-white font-black text-xl tracking-tight">Stay Connected</h4>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Email address"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 px-6 text-base font-medium outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/20 transition-all placeholder:text-indigo-200 text-white"
                />
                <button className="absolute right-2.5 top-2.5 bg-white text-[#5244e6] p-3 rounded-xl transition-all shadow-lg active:scale-95 hover-swing">
                  <Send size={22} />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex gap-5">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                  <button key={idx} className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#5244e6] transition-all hover-swing shadow-xl">
                    <Icon size={22} />
                  </button>
                ))}
              </div>
              
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex items-center gap-4 hover-swing cursor-default transition-all hover:bg-white/20 inline-flex self-start">
                <ShieldCheck className="text-indigo-200" size={28} />
                <div className="leading-tight">
                  <p className="font-black text-xs uppercase tracking-widest opacity-60">Global Standard</p>
                  <p className="font-bold text-base">ISO 27001 Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOVED COPYRIGHT HERE: Bottom Section */}
        <div className="mt-16 pt-8 border-t border-white/10 relative z-10">
          <p className="text-indigo-200/60 font-bold text-xs uppercase tracking-[0.2em] text-center lg:text-left">
            © 2024 FINANCE TRACKER. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
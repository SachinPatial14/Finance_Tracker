import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp, Shield, Zap, MousePointer2, LayoutDashboard, Rocket,
  Fingerprint, Lock, ShieldCheck, Bell, FileText, Settings,
  Globe, Users, Star, Menu, X
} from 'lucide-react';
import Footer from '../components/Footer';

const LandingPage = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] relative overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-4 md:px-12 py-5 flex justify-between items-center">
        <h1
          className="text-lg md:text-2xl font-black tracking-tight cursor-pointer group flex items-center gap-2"
          onClick={() => navigate('/')}
        >
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white rotate-[-10deg] group-hover:rotate-0 transition-transform duration-300 shrink-0">
            $
          </div>
          <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent group-hover:from-indigo-600 group-hover:to-indigo-500 transition-all truncate">
            FINANCE TRACKER
          </span>
        </h1>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => navigate('/login')}
            className="relative h-10 px-4 flex items-center justify-center font-bold text-slate-600 hover:text-indigo-600 transition-colors duration-300 cursor-pointer group"
          >
            <span className="relative z-10">Login</span>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </button>

          <button
            onClick={() => navigate('/signup')}
            className="group relative overflow-hidden px-8 py-3 bg-indigo-600 text-white font-extrabold rounded-xl transition-all duration-300
                       hover:bg-indigo-700 hover:scale-105 hover:-translate-y-0.5 active:scale-95
                       shadow-lg hover:shadow-[0_20px_40px_-10px_rgba(79,70,229,0.4)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span className="relative flex items-center gap-2">
              Get Started <Zap size={16} />
            </span>
          </button>
        </div>

        <button
          className="md:hidden p-2 z-[110]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Modal */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[95] md:hidden">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute top-[72px] left-0 w-full h-[calc(100vh-72px)] bg-slate-50/95 backdrop-blur-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-5 duration-300">
            <button
              onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
              className="w-full py-4 border-b border-slate-200 font-bold text-slate-700 text-left text-lg"
            >
              Login
            </button>

            <button
              onClick={() => { navigate('/signup'); setIsMenuOpen(false); }}
              className="w-full py-5 bg-indigo-600 text-white font-extrabold rounded-2xl text-lg shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              Get Started <Zap size={20} />
            </button>

            <div className="mt-auto flex justify-center pb-6">
              <div className="px-4 py-2 bg-indigo-50 rounded-full text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                Secure & Encrypted
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Hero Section */}
      <main className="max-w-[1600px] mx-auto p-4 md:p-12 space-y-12 pt-[96px]">
        <div className="w-full bg-slate-50 rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-16 border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl z-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs md:text-sm font-bold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
                </span>
                Trusted by 50,000+ users worldwide
              </div>

              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tighter">
                Unlock Financial <br /> <span className="text-indigo-600">Freedom</span>
              </h2>
              <p className="text-base md:text-xl text-slate-500 mb-10 font-medium leading-relaxed">
                Seamlessly manage money, investments, and goals with our high-performance tracking dashboard. Experience real-time analytics designed for the modern investor.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 mb-12">
                <button onClick={() => navigate('/signup')} className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white text-lg font-bold rounded-2xl shadow-2xl hover:bg-indigo-700 transition-all cursor-pointer hover:scale-105 active:scale-95">
                  Explore Features
                </button>
                <div className="flex -space-x-3 items-center">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-slate-50 bg-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="flex items-center ml-4 text-xs md:text-sm font-bold text-slate-400">
                    Join the community
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-slate-200/60">
                <div className="flex flex-col items-center lg:items-start gap-1">
                  <div className="text-indigo-600 mb-2"><Shield size={24} /></div>
                  <h4 className="font-bold text-slate-900">Secure</h4>
                  <p className="text-xs text-slate-400 font-medium">Bank-grade encryption</p>
                </div>
                <div className="flex flex-col items-center lg:items-start gap-1">
                  <div className="text-emerald-500 mb-2"><Zap size={24} /></div>
                  <h4 className="font-bold text-slate-900">Real-time</h4>
                  <p className="text-xs text-slate-400 font-medium">Instant data updates</p>
                </div>
                <div className="flex flex-col items-center lg:items-start gap-1">
                  <div className="text-amber-500 mb-2"><TrendingUp size={24} /></div>
                  <h4 className="font-bold text-slate-900">Growth</h4>
                  <p className="text-xs text-slate-400 font-medium">Smart asset tracking</p>
                </div>
              </div>
            </div>

            {/* Decorative Image Container - Fixed Width on Desktop, Fluid on Mobile */}
            <div className="relative hidden lg:block">
              <div className="absolute -inset-10 bg-indigo-500/10 blur-[100px] rounded-full"></div>
              <div className="w-[450px] xl:w-[550px] h-[400px] bg-white rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 p-6 transform rotate-2 relative z-10">
                <div className="w-full h-full bg-slate-50 rounded-[1.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center gap-4">
                  <div className="p-6 bg-white rounded-3xl shadow-sm">
                    <TrendingUp size={60} className="text-indigo-600" />
                  </div>
                  <div className="text-center">
                    <p className="text-slate-900 font-black text-xl">Market Performance</p>
                    <p className="text-emerald-500 font-bold">+12.5% this month</p>
                  </div>
                </div>
                <div className="absolute -left-12 top-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 animate-bounce transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                      <Zap size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Balance</p>
                      <p className="text-lg font-black text-slate-900">$42,900.00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Use Cases Section */}
        <section className="py-12 px-2 md:px-6 lg:px-0">
          <div className="mb-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-600 text-[10px] text-white font-black rounded-lg uppercase tracking-widest mb-4">
              Adaptive Ecosystem
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter">One Platform. Endless Scenarios</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-7 rounded-[2rem] text-white shadow-lg hover:shadow-2xl transition-all h-full flex flex-col">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp size={20} />
              </div>
              <h4 className="text-2xl font-black mb-3">Build & Grow <br />Your Legacy</h4>
              <p className="text-indigo-100 text-sm font-medium mb-8 leading-relaxed">Automate investments, visualize compound growth, and hit your milestones.</p>
              <div className="mt-auto space-y-3">
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 flex items-center justify-between">
                  <span className="text-sm font-bold">$10,000 / month</span>
                  <div className="w-8 h-4 bg-indigo-400 rounded-full relative">
                    <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <button className="w-full py-2.5 bg-white text-indigo-600 text-sm font-black rounded-xl">Start Building</button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-400 to-teal-600 p-7 rounded-[2rem] text-white shadow-lg hover:shadow-2xl transition-all h-full flex flex-col">
              <div className="flex justify-center py-4">
                <div className="relative">
                  <Globe size={64} className="text-white/20" />
                  <Zap size={24} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
              <h4 className="text-2xl font-black mb-3">Global Finances. <br />Simplified</h4>
              <p className="text-emerald-50 text-sm font-medium mb-8 leading-relaxed">Real-time conversion, borderless tracking and zero fee transfers.</p>
              <button className="mt-auto w-full py-3 bg-emerald-300/30 backdrop-blur-sm border border-white/20 text-sm font-black rounded-xl">Sync Your Team</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 md:col-span-2 lg:col-span-1">
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-7 rounded-[2rem] text-white shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <Users size={20} />
                  <h4 className="text-lg font-black">Smart Shared Goals</h4>
                </div>
                <p className="text-amber-50 text-xs font-medium mb-4">Manage household budgets and save together.</p>
                <div className="bg-white/20 h-1.5 rounded-full overflow-hidden mb-2">
                  <div className="bg-white h-full w-[70%]"></div>
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter">
                  <span>$15,000 / 20k</span>
                  <span className="bg-white text-orange-600 px-2 py-0.5 rounded">Collaborate</span>
                </div>
              </div>

              <div className="bg-slate-900 p-7 rounded-[2rem] text-white shadow-md border border-slate-800">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-black leading-tight">Financial <br /> Clarity. <span className="text-emerald-400">Unleashed</span></h4>
                  <div className="w-10 h-10 rounded-full border-2 border-emerald-500/30 border-t-emerald-500 flex items-center justify-center text-[10px] font-black shrink-0">40%</div>
                </div>
                <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-black transition-colors">Automate My Taxes</button>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-8">
          <div className="text-center mb-12 px-4">
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-3 tracking-tighter">Smart, Simple and Powerful</h3>
            <p className="text-indigo-600 text-base md:text-xl font-bold leading-tight">Your Entire Financial World. One Intelligent Dashboard</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
            <div className="bg-white p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <MousePointer2 size={28} />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-3">Intelligent Automation</h4>
              <p className="text-slate-500 font-medium leading-relaxed">Automate budgeting, track expenses, and receive personalized insights driven by AI.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <LayoutDashboard size={28} />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-3">Effortless Management</h4>
              <p className="text-slate-500 font-medium leading-relaxed">Connect all your accounts for a unified view. Intuitive design, zero complexity.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Rocket size={28} />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-3">Amplify Your Wealth</h4>
              <p className="text-slate-500 font-medium leading-relaxed">Analyze investments, set financial goals, and simulate future scenarios for growth.</p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-slate-50 rounded-[2.5rem] md:rounded-[4rem] px-4 md:px-12 border border-slate-100 relative overflow-hidden">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">Trusted by Thousands</h3>
            <div className="inline-block px-5 py-2 bg-indigo-600/10 text-indigo-600 font-bold rounded-xl text-sm">
              Our Global Community
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-20">
            {/* Sarah */}
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl transition-all relative mt-8 md:mt-0">
              <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg -mt-16 overflow-hidden mb-6 group-hover:scale-105 transition-transform shrink-0">
                <img src="https://i.pravatar.cc/150?u=sarah" alt="Sarah M." className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-black text-slate-900">Sarah M.</h4>
              <p className="text-slate-400 font-bold text-xs mb-4 uppercase tracking-wider">Freelance Designer</p>
              <div className="flex gap-1 mb-6 text-amber-400">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-slate-500 font-medium leading-relaxed italic">"FINANCE Tracker transformed how I manage my freelance income. It's intuitive, powerful, and beautiful."</p>
              <div className="mt-8 text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-widest">Verified User</div>
            </div>

            {/* David */}
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl transition-all relative mt-12 md:mt-0">
              <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg -mt-16 overflow-hidden mb-6 group-hover:scale-105 transition-transform shrink-0">
                <img src="https://i.pravatar.cc/150?u=david" alt="David L." className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-black text-slate-900">David L.</h4>
              <p className="text-slate-400 font-bold text-xs mb-4 uppercase tracking-wider">Tech Entrepreneur</p>
              <div className="flex gap-1 mb-6 text-amber-400">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-slate-500 font-medium leading-relaxed italic">"Managing global assets was a headache until FINANCE Tracker. Real-time insights are a game changer."</p>
              <div className="mt-8 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest">Verified User</div>
            </div>

            {/* Alex & Mia */}
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl transition-all relative mt-12 lg:mt-0">
              <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg -mt-16 overflow-hidden mb-6 group-hover:scale-105 transition-transform shrink-0">
                <img src="https://i.pravatar.cc/150?u=couple" alt="Alex & Mia" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-black text-slate-900">Alex & Mia</h4>
              <p className="text-slate-400 font-bold text-xs mb-4 uppercase tracking-wider">Young Couple</p>
              <div className="flex gap-1 mb-6 text-amber-400">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-slate-500 font-medium leading-relaxed italic">"We hit our down payment goal 6 months early thanks to shared goals and smart budget tools!"</p>
              <div className="mt-8 text-[10px] font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full uppercase tracking-widest">Verified User</div>
            </div>
          </div>

          <div className="pt-16 border-t border-slate-200">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
              {/* Stats Section */}
              <div className="flex flex-col items-center lg:items-start group cursor-default text-center lg:text-left">
                <div className="relative">
                  <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter transition-colors group-hover:text-indigo-600">50,000+</span>
                  <div className="absolute -top-1 -right-4 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                </div>
                <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Active Users Worldwide</span>
              </div>

              {/* Logo Cards with Hover Effects */}
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 items-center">
                {/* Forbes Card */}
                <div className="flex items-center gap-3 px-4 py-2 md:py-3 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-slate-300 group/item cursor-pointer">
                  <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black shrink-0 transition-transform group-hover/item:scale-110">F</div>
                  <span className="font-black text-slate-400 text-sm md:text-base tracking-tighter transition-colors group-hover/item:text-slate-900">Forbes Finance</span>
                </div>

                {/* Wealth Journal Card */}
                <div className="flex items-center gap-3 px-4 py-2 md:py-3 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-indigo-200 group/item cursor-pointer">
                  <div className="p-1.5 bg-indigo-50 rounded-lg shrink-0 transition-colors group-hover/item:bg-indigo-600">
                    <TrendingUp className="text-indigo-600 transition-colors group-hover/item:text-white" size={18} />
                  </div>
                  <span className="font-black text-slate-400 text-sm md:text-base tracking-tighter transition-colors group-hover/item:text-indigo-600">Wealth Journal</span>
                </div>

                {/* Global Investor Card */}
                <div className="flex items-center gap-3 px-4 py-2 md:py-3 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-emerald-200 group/item cursor-pointer">
                  <div className="p-1.5 bg-emerald-50 rounded-lg shrink-0 transition-colors group-hover/item:bg-emerald-500">
                    <Globe className="text-emerald-500 transition-colors group-hover/item:text-white" size={18} />
                  </div>
                  <span className="font-black text-slate-400 text-sm md:text-base tracking-tighter transition-colors group-hover/item:text-emerald-600">Global Investor</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="py-16 bg-slate-100/50 rounded-[2.5rem] md:rounded-[4rem] px-4 md:px-12 border border-slate-200/60">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-3xl shadow-xl flex items-center justify-center mb-6">
              <Shield size={40} className="text-indigo-600" />
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-2 tracking-tighter">Security & Privacy</h3>
            <p className="text-slate-500 font-bold text-sm md:text-lg">Your Financial World. Protected.</p>
          </div>
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-slate-200/60 shadow-sm flex flex-col md:flex-row items-center gap-10">
              <div className="relative w-24 h-24 md:w-40 md:h-40 flex items-center justify-center shrink-0">
                <Lock size={60} className="text-indigo-600 md:size-[80px]" />
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-full border-4 border-white">
                  <ShieldCheck size={20} />
                </div>
              </div>
              <div className="flex-1 w-full text-center md:text-left">
                <h4 className="text-xl md:text-2xl font-black text-slate-900 mb-6">Account Protection</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <ShieldCheck size={18} className="text-indigo-600 shrink-0" />
                    <span className="text-sm font-bold text-slate-700">Bank-Grade Encryption</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <Fingerprint size={18} className="text-emerald-500 shrink-0" />
                    <span className="text-sm font-bold text-slate-700">Multi-Factor Auth</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <Bell size={18} className="text-amber-500 shrink-0" />
                    <span className="text-sm font-bold text-slate-700">Fraud Detection</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-indigo-600 rounded-2xl border border-indigo-700">
                    <span className="text-sm font-bold text-white">Advanced Protection</span>
                    <div className="w-8 h-4 bg-white/20 rounded-full relative shrink-0">
                      <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-slate-200/60 shadow-sm flex flex-col md:flex-row items-center gap-10">
              <div className="relative w-24 h-24 md:w-40 md:h-40 flex items-center justify-center shrink-0">
                <Settings size={60} className="text-emerald-600 md:size-[80px]" />
              </div>
              <div className="flex-1 w-full text-center md:text-left">
                <h4 className="text-xl md:text-2xl font-black text-slate-900 mb-6">Data & Privacy Controls</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <FileText size={18} className="text-indigo-600 shrink-0" />
                      <span className="text-sm font-bold text-slate-700">Data Access</span>
                    </div>
                    <button className="text-[10px] uppercase font-black text-indigo-600 bg-white px-3 py-1 rounded-lg border border-indigo-100">Manage</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <Zap size={18} className="text-emerald-500 shrink-0" />
                      <span className="text-sm font-bold text-slate-700">Ad Prefs</span>
                    </div>
                    <button className="text-[10px] uppercase font-black text-emerald-600 bg-white px-3 py-1 rounded-lg border border-emerald-100">Edit</button>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-slate-400 text-xs md:text-sm font-bold flex items-center justify-center gap-2">
              Learn more about our commitment to your safety <Lock size={14} />
            </p>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-white rounded-[2rem] md:rounded-[3rem] px-4 md:px-12 border border-slate-100">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">Why Choose Us</h3>
            <div className="inline-block px-5 py-1.5 bg-indigo-600 text-white font-bold rounded-lg text-[10px] md:text-xs uppercase tracking-wider">
              Experience the Difference
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-50 bg-slate-50/30 hover:bg-white hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-5 shrink-0">
                <Shield size={24} />
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-2">Robust Security</h4>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Protecting your data with bank-grade encryption and fraud detection.</p>
            </div>
            <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-50 bg-slate-50/30 hover:bg-white hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-5 shrink-0">
                <TrendingUp size={24} />
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-2">Smart Growth Tools</h4>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">AI-powered insights and portfolio analysis to amplify your wealth.</p>
            </div>
            <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-50 bg-slate-50/30 hover:bg-white hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-5 shrink-0">
                <LayoutDashboard size={24} />
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-2">Unified Financial View</h4>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Connect all accounts for a holistic, real-time picture of your finances.</p>
            </div>
            <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-50 bg-slate-50/30 hover:bg-white hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-5 shrink-0">
                <Zap size={24} />
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-2">Blazing Fast Sync</h4>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Instant data updates and lightning-fast performance across all devices.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
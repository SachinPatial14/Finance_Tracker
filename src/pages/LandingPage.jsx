import { useNavigate } from 'react-router-dom';
import { TrendingUp, Shield, Zap,  } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-12 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tight cursor-pointer" onClick={() => navigate('/')}>
          FINANCE TRACKER
        </h1>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/login')} className="px-6 py-2.5 font-bold text-slate-700 hover:text-indigo-600 transition-colors cursor-pointer">Login</button>
          <button onClick={() => navigate('/signup')} className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all cursor-pointer">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-[1600px] mx-auto p-12">
        <div className="w-full bg-slate-50 rounded-[3rem] p-16 border border-slate-100 shadow-sm relative min-h-[600px] overflow-hidden">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
                </span>
                Trusted by 50,000+ users worldwide
              </div>

              <h2 className="text-7xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tighter">
                Unlock Financial <br /> <span className="text-indigo-600">Freedom</span>
              </h2>
              <p className="text-xl text-slate-500 mb-10 font-medium leading-relaxed">
                Seamlessly manage money, investments, and goals with our high-performance tracking dashboard. Experience real-time analytics designed for the modern investor.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 mb-12">
                <button onClick={() => navigate('/signup')} className="px-10 py-5 bg-indigo-600 text-white text-lg font-bold rounded-2xl shadow-2xl hover:bg-indigo-700 transition-all cursor-pointer hover:scale-105 active:scale-95">
                  Explore Features
                </button>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-50 bg-slate-200 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                    </div>
                  ))}
                  <div className="flex items-center ml-4 text-sm font-bold text-slate-400">
                    Join the community
                  </div>
                </div>
              </div>

              {/* Mini Features Row */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200/60">
                <div className="flex flex-col gap-1">
                  <div className="text-indigo-600 mb-2"><Shield size={24} /></div>
                  <h4 className="font-bold text-slate-900">Secure</h4>
                  <p className="text-xs text-slate-400 font-medium">Bank-grade encryption</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-emerald-500 mb-2"><Zap size={24} /></div>
                  <h4 className="font-bold text-slate-900">Real-time</h4>
                  <p className="text-xs text-slate-400 font-medium">Instant data updates</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-amber-500 mb-2"><TrendingUp size={24} /></div>
                  <h4 className="font-bold text-slate-900">Growth</h4>
                  <p className="text-xs text-slate-400 font-medium">Smart asset tracking</p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
               {/* Background Glow */}
               <div className="absolute -inset-10 bg-indigo-500/10 blur-[100px] rounded-full"></div>
               
               <div className="w-[550px] h-[400px] bg-white rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 p-6 transform rotate-2 relative z-10">
                  <div className="w-full h-full bg-slate-50 rounded-[1.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center gap-4">
                    <div className="p-6 bg-white rounded-3xl shadow-sm">
                      <TrendingUp size={60} className="text-indigo-600" />
                    </div>
                    <div className="text-center">
                      <p className="text-slate-900 font-black text-xl">Market Performance</p>
                      <p className="text-emerald-500 font-bold">+12.5% this month</p>
                    </div>
                  </div>
                  
                  {/* Floating Element 1 */}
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
      </main>
    </div>
  );
};

export default LandingPage;
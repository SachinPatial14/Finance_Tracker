import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import { TrendingUp, LogOut, User, Edit3, X, AlertCircle, ChevronLeft, ChevronRight, Menu, Wallet, PieChart as PieIcon, CreditCard } from 'lucide-react';

const Dashboard = ({ onLogout }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')));
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); 
  
  const [editFormData, setEditFormData] = useState({ ...user });

  const [currentPage, setCurrentPage] = useState(1);
  const [currentPageBills, setCurrentPageBills] = useState(1);
  const itemsPerPage = 4;

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    if (onLogout) onLogout(); 
    navigate('/'); 
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = allUsers.map(u => u.email === user.email ? editFormData : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', JSON.stringify(editFormData));
    setUser(editFormData);
    setShowEditModal(false);
    setShowProfileMenu(false);
    alert("Profile updated successfully!");
  };

  const COLORS = ['#2563eb', '#22c55e', '#16a34a', '#818cf8'];
  const portfolioData = [{ name: 'Stocks', value: 35 }, { name: 'Bonds', value: 30 }, { name: 'Real Estate', value: 35 }];
  const barData = [{ name: 'Mon', value: 2400 }, { name: 'Tue', value: 1398 }, { name: 'Wed', value: 9800 }, { name: 'Thu', value: 3908 }, { name: 'Fri', value: 4800 }, { name: 'Sat', value: 3800 }];
  const areaData = [{ name: 'Jan', uv: 4000 }, { name: 'Feb', uv: 3000 }, { name: 'Mar', uv: 2000 }, { name: 'Apr', uv: 2780 }, { name: 'May', uv: 1890 }, { name: 'Jun', uv: 2390 }];

  const tableData = [
    { id: 1, category: 'Investment', desc: 'Tech Stock Purchase', amount: '$5,000', status: 'Completed' },
    { id: 2, category: 'Investment', desc: 'Mutual Funds', amount: '$5,000', status: 'Completed' },
    { id: 3, category: 'Subscription', desc: 'Trading Tools', amount: '$5,000', status: 'Completed' },
    { id: 4, category: 'Learning', desc: 'Advanced Trading', amount: '$6,000', status: 'Completed' },
    { id: 5, category: 'Utility', desc: 'Cloud Server', amount: '$1,200', status: 'Pending' },
    { id: 6, category: 'Investment', desc: 'Crypto Asset', amount: '$3,400', status: 'Completed' },
    { id: 7, category: 'Learning', desc: 'UI/UX Course', amount: '$500', status: 'Completed' },
    { id: 8, category: 'Subscription', desc: 'Netflix Yearly', amount: '$150', status: 'Completed' },
  ];

  const billsData = [
    { id: 1, type: 'Credit Card', provider: 'Chase Bank', dueDate: 'Feb 15', amount: '$1,200' },
    { id: 2, type: 'Insurance', provider: 'Geico', dueDate: 'Feb 18', amount: '$240' },
    { id: 3, type: 'Rent', provider: 'Skyline Apts', dueDate: 'Mar 01', amount: '$2,800' },
    { id: 4, type: 'Utilities', provider: 'Clean Water Co', dueDate: 'Mar 05', amount: '$85' },
    { id: 5, type: 'Software', provider: 'Adobe Creative', dueDate: 'Mar 12', amount: '$55' },
    { id: 6, type: 'Internet', provider: 'Verizon Fios', dueDate: 'Mar 14', amount: '$79' },
    { id: 7, type: 'Gym', provider: 'Equinox', dueDate: 'Mar 15', amount: '$210' },
    { id: 8, type: 'Loan', provider: 'Student Finance', dueDate: 'Mar 20', amount: '$450' },
  ];

  const currentItems = tableData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(tableData.length / itemsPerPage);
  const currentBills = billsData.slice((currentPageBills - 1) * itemsPerPage, currentPageBills * itemsPerPage);
  const totalPagesBills = Math.ceil(billsData.length / itemsPerPage);

  const NavLinks = () => (
    <>
      <button className="flex items-center gap-2 text-slate-600 font-bold hover:text-indigo-600 transition-colors py-2 lg:py-0"><Wallet size={18}/> Overview</button>
      <button className="flex items-center gap-2 text-slate-600 font-bold hover:text-indigo-600 transition-colors py-2 lg:py-0"><PieIcon size={18}/> Investments</button>
      <button className="flex items-center gap-2 text-slate-600 font-bold hover:text-indigo-600 transition-colors py-2 lg:py-0"><CreditCard size={18}/> Bills</button>
    </>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <nav className="bg-white border-b border-slate-200 px-4 md:px-8 lg:px-12 py-4 md:py-5 sticky top-0 z-40">
        <div className="flex justify-between items-center max-w-[1600px] mx-auto">
          <div className="flex items-center gap-6 lg:gap-10">
            <h1 className="text-lg md:text-2xl font-black tracking-tight cursor-pointer" onClick={() => navigate('/dashboard')}>
              FINANCE TRACKER
            </h1>
            <div className="hidden lg:flex items-center gap-8">
              <NavLinks />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative hidden md:block">
              <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-3 font-bold text-slate-700 hover:bg-slate-50 p-2 rounded-xl cursor-pointer">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm">
                  {user?.fullName?.charAt(0).toUpperCase()}
                </div>
                <span className="hidden lg:inline">{user?.fullName}</span>
              </button>
              
              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-72 md:w-80 bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-2xl border border-slate-100 p-4 md:p-6 z-50">
                    <div className="flex flex-col items-center border-b border-slate-50 pb-4 mb-4">
                      <h4 className="font-bold text-slate-900">{user?.fullName}</h4>
                      <p className="text-xs text-slate-400">{user?.email}</p>
                    </div>
                    <button onClick={() => setShowEditModal(true)} className="w-full flex items-center justify-center gap-2 py-3 mb-2 bg-slate-50 text-slate-700 rounded-xl font-bold hover:bg-slate-100 transition-all"><Edit3 size={16}/> Edit Profile</button>
                    <button onClick={() => setShowLogoutModal(true)} className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-all"><LogOut size={16}/> Logout</button>
                </div>
              )}
            </div>

            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 p-6 flex flex-col gap-2 shadow-xl animate-in slide-in-from-top duration-200">
             <NavLinks />
             <div className="border-t border-slate-100 pt-4 mt-2">
                <div className="flex items-center gap-3 mb-4 md:hidden">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">{user?.fullName?.charAt(0).toUpperCase()}</div>
                  <div><p className="font-bold text-slate-900">{user?.fullName}</p><p className="text-xs text-slate-400">{user?.email}</p></div>
                </div>
                <button onClick={() => {setShowEditModal(true); setIsMobileMenuOpen(false)}} className="w-full text-left font-bold text-slate-600 py-2 hover:text-indigo-600">Edit Profile</button>
                <button onClick={() => {setShowLogoutModal(true); setIsMobileMenuOpen(false)}} className="w-full text-left font-bold text-red-600 py-2 hover:bg-red-50">Logout</button>
             </div>
          </div>
        )}
      </nav>

      <main className="max-w-[1600px] mx-auto p-4 md:p-8 lg:p-12">
        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          <div className="col-span-12 lg:col-span-8 space-y-6 md:space-y-10">
            <div className="flex flex-col gap-3 md:gap-4">
              <div className="flex items-center gap-4 md:gap-6">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                  Executive Summary
                </h2>
                <div className="shrink-0 w-10 h-10 md:w-16 md:h-16 bg-indigo-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl rotate-3">
                  <div className="text-white"><TrendingUp size={24} className="md:w-8 md:h-8" /></div>
                </div>
              </div>
              <p className="text-slate-500 font-medium text-sm md:text-lg leading-relaxed max-w-2xl">
                System Status: <span className="text-emerald-600 font-bold">Active</span> 
                <span className="mx-2 md:mx-3 text-slate-300">|</span> 
                Market Analysis: <span className="text-slate-900 font-semibold">Live Data Feed</span>
              </p>
            </div>

            {/* Transaction Table */}
            <section className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm p-5 md:p-10">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-bold">Transaction History</h3>
                <div className="flex items-center gap-2">
                   <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-1 md:p-2 rounded-lg hover:bg-slate-100 disabled:opacity-30"><ChevronLeft size={20} /></button>
                   <span className="text-xs md:text-sm font-bold text-slate-600">Page {currentPage} of {totalPages}</span>
                   <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-1 md:p-2 rounded-lg hover:bg-slate-100 disabled:opacity-30"><ChevronRight size={20} /></button>
                </div>
              </div>
              <div className="overflow-x-auto -mx-5 md:mx-0">
                <table className="w-full text-left min-w-[500px] md:min-w-full px-5 md:px-0">
                  <thead>
                    <tr className="text-slate-400 text-xs md:text-sm font-bold border-b border-slate-100">
                      <th className="pb-4 px-5 md:px-0">Category</th>
                      <th className="pb-4">Description</th>
                      <th className="pb-4 text-right">Amount</th>
                      <th className="pb-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {currentItems.map(row => (
                      <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 md:py-5 px-5 md:px-0 font-bold text-sm md:text-base">{row.category}</td>
                        <td className="py-4 md:py-5 text-slate-500 font-medium text-xs md:text-sm">{row.desc}</td>
                        <td className="py-4 md:py-5 font-bold text-slate-900 text-right text-sm md:text-base">{row.amount}</td>
                        <td className="py-4 md:py-5 text-center">
                          <span className={`inline-block px-3 md:px-4 py-1 rounded-full text-[10px] md:text-xs font-bold ${row.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{row.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Obligations Table */}
            <section className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm p-5 md:p-10">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-bold">Upcoming Obligations</h3>
                <div className="flex items-center gap-2">
                   <button disabled={currentPageBills === 1} onClick={() => setCurrentPageBills(p => p - 1)} className="p-1 md:p-2 rounded-lg hover:bg-slate-100 disabled:opacity-30"><ChevronLeft size={20} /></button>
                   <span className="text-xs md:text-sm font-bold text-slate-600">Page {currentPageBills} of {totalPagesBills}</span>
                   <button disabled={currentPageBills === totalPagesBills} onClick={() => setCurrentPageBills(p => p + 1)} className="p-1 md:p-2 rounded-lg hover:bg-slate-100 disabled:opacity-30"><ChevronRight size={20} /></button>
                </div>
              </div>
              <div className="overflow-x-auto -mx-5 md:mx-0">
                <table className="w-full text-left min-w-[500px] md:min-w-full px-5 md:px-0">
                  <thead>
                    <tr className="text-slate-400 text-xs md:text-sm font-bold border-b border-slate-100">
                      <th className="pb-4 px-5 md:px-0">Type</th>
                      <th className="pb-4">Provider</th>
                      <th className="pb-4">Due Date</th>
                      <th className="pb-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {currentBills.map(bill => (
                      <tr key={bill.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 md:py-5 px-5 md:px-0 font-bold text-sm md:text-base">{bill.type}</td>
                        <td className="py-4 md:py-5 text-slate-500 font-medium text-xs md:text-sm">{bill.provider}</td>
                        <td className="py-4 md:py-5 font-bold text-slate-700 text-sm">{bill.dueDate}</td>
                        <td className="py-4 md:py-5 font-bold text-indigo-600 text-right text-sm md:text-base">{bill.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Charts Section */}
          <div className="col-span-12 lg:col-span-4 space-y-6 md:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <section className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 p-6 md:p-8 shadow-sm">
                <h3 className="font-bold mb-6 text-slate-400 uppercase text-[10px] md:text-xs tracking-widest">Asset Allocation</h3>
                <div className="w-full h-40 md:h-48">
                  <ResponsiveContainer><PieChart><Pie data={portfolioData} dataKey="value" innerRadius={40} outerRadius={60} stroke="none" paddingAngle={5}>{portfolioData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
                </div>
              </section>

              <section className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 p-6 md:p-8 shadow-sm">
                <h3 className="font-bold mb-6 text-slate-400 uppercase text-[10px] md:text-xs tracking-widest">Weekly Activity</h3>
                <div className="w-full h-40 md:h-48">
                  <ResponsiveContainer><BarChart data={barData}><Bar dataKey="value" fill="#818cf8" radius={[4, 4, 0, 0]} /><Tooltip cursor={{fill: 'transparent'}} /></BarChart></ResponsiveContainer>
                </div>
              </section>

              <section className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 p-6 md:p-8 shadow-sm sm:col-span-2 lg:col-span-1">
                <h3 className="font-bold mb-6 text-slate-400 uppercase text-[10px] md:text-xs tracking-widest">Growth Forecast</h3>
                <div className="w-full h-40 md:h-48">
                  <ResponsiveContainer><AreaChart data={areaData}><defs><linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/></linearGradient></defs><Area type="monotone" dataKey="uv" stroke="#22c55e" fillOpacity={1} fill="url(#colorUv)" /><Tooltip /></AreaChart></ResponsiveContainer>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm md:max-w-md rounded-[1.5rem] md:rounded-[2rem] shadow-2xl p-6 md:p-8 text-center">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4"><AlertCircle size={28} /></div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-2">Confirm Logout</h2>
            <p className="text-slate-500 mb-6 md:mb-8 text-sm md:text-base font-medium">Are you sure you want to logout?</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-3 md:py-4 bg-slate-100 text-slate-600 font-bold rounded-xl md:rounded-2xl hover:bg-slate-200 transition-all">Cancel</button>
              <button onClick={handleLogout} className="flex-1 py-3 md:py-4 bg-red-600 text-white font-bold rounded-xl md:rounded-2xl hover:bg-red-700 shadow-lg shadow-red-200 transition-all">Logout</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl p-6 md:p-10 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900">Edit Profile</h2>
              <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={24} /></button>
            </div>
            <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              <div className="md:col-span-2">
                <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase ml-1">Full Name</label>
                <input type="text" value={editFormData.fullName} onChange={(e) => setEditFormData({...editFormData, fullName: e.target.value})} className="w-full p-3 md:p-3.5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500" required />
              </div>
              <div>
                <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase ml-1">Age</label>
                <input type="text" value={editFormData.age} onChange={(e) => setEditFormData({...editFormData, age: e.target.value})} className="w-full p-3 md:p-3.5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none" required />
              </div>
              <div>
                <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase ml-1">Gender</label>
                <select value={editFormData.gender} onChange={(e) => setEditFormData({...editFormData, gender: e.target.value})} className="w-full p-3 md:p-3.5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase ml-1">City</label>
                <input type="text" value={editFormData.city} onChange={(e) => setEditFormData({...editFormData, city: e.target.value})} className="w-full p-3 md:p-3.5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none" required />
              </div>
              <div>
                <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase ml-1">State</label>
                <input type="text" value={editFormData.state} onChange={(e) => setEditFormData({...editFormData, state: e.target.value})} className="w-full p-3 md:p-3.5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none" required />
              </div>
              <div className="md:col-span-2">
                <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase ml-1">Email</label>
                <input type="email" value={editFormData.email} className="w-full p-3 md:p-3.5 bg-slate-100 border border-slate-200 rounded-xl md:rounded-2xl cursor-not-allowed" readOnly />
              </div>
              <div className="md:col-span-2">
                <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase ml-1">Password</label>
                <input type="password" value={editFormData.password} onChange={(e) => setEditFormData({...editFormData, password: e.target.value})} className="w-full p-3 md:p-3.5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500" required />
              </div>
              <button type="submit" className="md:col-span-2 w-full bg-indigo-600 text-white font-bold py-3 md:py-4 rounded-xl md:rounded-2xl mt-4 hover:bg-indigo-700 shadow-lg active:scale-[0.98] transition-all">Save All Changes</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
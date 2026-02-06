import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', confirmPassword: '',
    dob: '', age: '', gender: 'Male', city: '', state: '', pincode: '', religion: ''
  });

  const calculateAge = (birthday) => {
    const ageDifMs = Date.now() - new Date(birthday).getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const handleDobChange = (e) => {
    const dob = e.target.value;
    const age = calculateAge(dob);
    setFormData({ ...formData, dob, age });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (existingUsers.some(user => user.email === formData.email)) {
      alert("Email already registered!");
      return;
    }
    const { confirmPassword, ...userToSave } = formData;
    localStorage.setItem('users', JSON.stringify([...existingUsers, userToSave]));
    alert("Account created!");
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] py-12 px-6">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-[2.5rem] p-10 border border-slate-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">Create Account</h1>
          <p className="text-slate-500 mt-2">Join our community today</p>
        </div>

        <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Full Name</label>
            <input type="text" required placeholder="John Doe" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Email</label>
            <input type="email" required placeholder="john@example.com" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Password</label>
            <input type="password" required placeholder="••••••••" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Confirm Password</label>
            <input type="password" required placeholder="••••••••" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Date of Birth</label>
            <input type="date" required className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              onChange={handleDobChange} />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Calculated Age</label>
            <input type="text" readOnly value={formData.age} placeholder="Age" className="w-full p-3.5 bg-slate-100 border border-slate-200 rounded-2xl text-slate-500 cursor-not-allowed" />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Gender</label>
            <select className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
              onChange={(e) => setFormData({...formData, gender: e.target.value})}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Religion</label>
            <input type="text" placeholder="Hinduism, etc." className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              onChange={(e) => setFormData({...formData, religion: e.target.value})} />
          </div>

          <div className="md:col-span-2 grid grid-cols-3 gap-4">
             <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">City</label>
                <input type="text" required className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                  onChange={(e) => setFormData({...formData, city: e.target.value})} />
             </div>
             <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">State</label>
                <input type="text" required className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                  onChange={(e) => setFormData({...formData, state: e.target.value})} />
             </div>
             <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 ml-1 uppercase tracking-wider">Pincode</label>
                <input type="text" required className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                  onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
             </div>
          </div>

          <button type="submit" className="md:col-span-2 w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl mt-4 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all transform active:scale-[0.98]">
            Sign Up
          </button>
        </form>

        {/* NEW ADDITION: Footer Paragraph */}
        <div className="mt-8 pt-6 border-t border-slate-50 text-center">
          <p className="text-slate-500">
            Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
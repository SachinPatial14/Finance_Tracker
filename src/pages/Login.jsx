import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const user = allUsers.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      // 1. Save user to storage
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      // 2. Notify App.jsx that the user has changed (This triggers re-render)
      onLoginSuccess(); 
      
      // 3. Now navigate to the dashboard
      navigate('/dashboard'); 
    } else {
      alert('Invalid email or password!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
      <div className="bg-white p-10 rounded-2xl w-full max-w-xl shadow-xl">
        <h1 className="text-3xl font-black mb-6">Sign In</h1>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            required
            placeholder="Email"
            className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            type="password"
            required
            placeholder="Password"
            className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-slate-500">
          New here?{' '}
          <Link to="/signup" className="text-indigo-600 font-bold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
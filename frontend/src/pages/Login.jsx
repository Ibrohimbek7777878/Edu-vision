import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/users/login/', formData);
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
      navigate('/dashboard');
    } catch (err) {
      alert('Username yoki parol xato!');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Orqa fonni olib tashladik (bg-blue-50 yo'q)
    <div className="min-h-screen flex items-center justify-center px-4">
      
      {/* Oq quti o'rniga -> glass-panel */}
      <div className="glass-panel w-full max-w-md p-8 rounded-2xl">
        
        <div className="text-center mb-8">
            <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/50">E</div>
            <h1 className="text-3xl font-bold text-white">Welcome back</h1>
            <p className="text-gray-300 text-sm">Sign in to continue your learning journey</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
            <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Username</label>
                <input type="text" name="username" onChange={handleChange} required className="w-full rounded-lg px-4 py-3 glass-input" placeholder="Enter username" />
            </div>
            <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Password</label>
                <input type="password" name="password" onChange={handleChange} required className="w-full rounded-lg px-4 py-3 glass-input" placeholder="••••••••" />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-500 transition shadow-lg shadow-blue-600/40">
                {loading ? 'Kirilmoqda...' : 'Login'}
            </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
            Don't have an account? <Link to="/signup" className="text-blue-400 font-bold hover:underline">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
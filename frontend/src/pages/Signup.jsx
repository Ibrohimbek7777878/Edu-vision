import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '', first_name: '', role: 'student' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { localStorage.clear(); }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/users/register/', formData);
      alert("Muvaffaqiyatli! Endi kiring.");
      navigate('/login');
    } catch (err) { alert("Xatolik!"); } 
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="glass-panel w-full max-w-md p-8 rounded-2xl">
        
        <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white">Create Account</h1>
        </div>

        {/* Role Switcher */}
        <div className="bg-white/10 p-1 rounded-xl flex mb-6">
            {['student', 'teacher'].map((r) => (
                <button 
                    key={r} type="button" 
                    onClick={() => setFormData({...formData, role: r})}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold capitalize transition ${formData.role === r ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                    {r}
                </button>
            ))}
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
            <input type="text" onChange={(e) => setFormData({...formData, first_name: e.target.value})} placeholder="Full Name" className="w-full rounded-lg px-4 py-3 glass-input" />
            <input type="text" onChange={(e) => setFormData({...formData, username: e.target.value})} placeholder="Username" className="w-full rounded-lg px-4 py-3 glass-input" />
            <input type="password" onChange={(e) => setFormData({...formData, password: e.target.value})} placeholder="Password" className="w-full rounded-lg px-4 py-3 glass-input" />

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-500 transition shadow-lg">
                {loading ? '...' : 'Create Account'}
            </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
            Already have an account? <Link to="/login" className="text-blue-400 font-bold hover:underline">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
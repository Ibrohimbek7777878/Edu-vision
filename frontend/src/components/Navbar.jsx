import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  // Tizimga kirganligini tekshirish (Token bormi?)
  const token = localStorage.getItem('access_token');

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-md bg-[#0f172a]/80">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-500/30 group-hover:scale-105 transition">
            E
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">EduVision</span>
        </Link>

        {/* ORTA MENYU (Linklar rangini o'zgartirdim) */}
        <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-300 font-medium hover:text-white transition-colors">Home</Link>
            <Link to="/courses" className="text-gray-300 font-medium hover:text-white transition-colors">Courses</Link>
            <Link to="/teachers" className="text-gray-300 font-medium hover:text-white transition-colors">Teachers</Link>
        </div>

        {/* O'NG TOMON (Login/Profile) */}
        <div className="flex items-center gap-4">
          
          {token ? (
            // AGAR KIRGAN BO'LSA
            <>
                <Link to="/dashboard" className="hidden md:block text-gray-300 font-medium hover:text-white transition-colors">
                    Dashboard
                </Link>
                <Link to="/profile" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-all shadow-sm">
                    👤
                </Link>
                <button 
                    onClick={handleLogout} 
                    className="text-red-400 font-bold text-sm hover:bg-red-500/10 px-4 py-2 rounded-xl transition-all border border-red-500/20"
                >
                    Log Out
                </button>
            </>
          ) : (
            // AGAR KIRMAGAN BO'LSA
            <>
                <Link to="/login" className="text-gray-300 font-bold hover:text-white transition-colors">
                    Log In
                </Link>
                <Link to="/signup" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-500/20 active:scale-95">
                    Sign Up Free
                </Link>
            </>
          )}

        </div>

      </div>
    </nav>
  );
};

export default Navbar;
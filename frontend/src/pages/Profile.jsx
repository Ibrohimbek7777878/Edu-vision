import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('account'); // Qaysi bo'lim ochiqligini bilish uchun
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    bio: '',
    avatar: null,
    role: '',
    username: ''
  });

  // Ma'lumotlarni olish
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/users/profile/');
        setFormData(response.data);
      } catch (error) {
        console.error("Xatolik:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.patch('/users/profile/', {
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone,
        bio: formData.bio
      });
      alert("Ma'lumotlar saqlandi! ✅");
    } catch (error) {
      alert("Xatolik yuz berdi ❌");
    }
  };

  if (loading) return <div className="text-center py-20">Yuklanmoqda...</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* TABS (Tugmalar) */}
        <div className="bg-white rounded-xl p-1 inline-flex mb-8 shadow-sm">
            <button 
                onClick={() => setActiveTab('account')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'account' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Account
            </button>
            <button 
                onClick={() => setActiveTab('statistics')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'statistics' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Statistics
            </button>
            <button 
                onClick={() => setActiveTab('security')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'security' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Security
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* CHAP TOMON: Profil kartasi (Doim ko'rinadi) */}
            <div className="md:col-span-1">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center sticky top-24">
                    <div className="w-32 h-32 mx-auto mb-4 relative">
                        {formData.avatar ? (
                            <img src={formData.avatar} alt="Profile" className="w-full h-full rounded-full object-cover border-4 border-white shadow-md" />
                        ) : (
                            <div className="w-full h-full rounded-full bg-blue-100 flex items-center justify-center text-4xl font-bold text-blue-600">
                                {formData.username ? formData.username[0].toUpperCase() : 'U'}
                            </div>
                        )}
                        <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full border-2 border-white shadow-sm hover:bg-blue-700 transition">
                            ✎
                        </button>
                    </div>
                    
                    <h2 className="text-xl font-bold text-gray-800">
                        {formData.first_name} {formData.last_name}
                    </h2>
                    <p className="text-gray-500 text-sm mb-2">@{formData.username}</p>
                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {formData.role}
                    </span>
                </div>
            </div>

            {/* O'NG TOMON: O'zgaruvchan qism */}
            <div className="md:col-span-2">
                
                {/* 1. ACCOUNT TAB */}
                {activeTab === 'account' && (
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Personal Information</h3>
                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">First Name</label>
                                <input type="text" name="first_name" value={formData.first_name || ''} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Last Name</label>
                                <input type="text" name="last_name" value={formData.last_name || ''} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                            </div>
                        </div>
                        <div className="mb-6">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                            <input type="text" name="phone" value={formData.phone || ''} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                        </div>
                        <div className="mb-6">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Bio</label>
                            <textarea rows="3" name="bio" value={formData.bio || ''} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2"></textarea>
                        </div>
                        <button onClick={handleSubmit} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                            Save Changes
                        </button>
                    </div>
                )}

                {/* 2. STATISTICS TAB */}
                {activeTab === 'statistics' && (
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Your Statistics</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                                <h4 className="text-2xl font-bold text-blue-600">5</h4>
                                <p className="text-gray-600 text-sm">Courses Enrolled</p>
                            </div>
                            <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                                <h4 className="text-2xl font-bold text-green-600">3</h4>
                                <p className="text-gray-600 text-sm">Completed</p>
                            </div>
                            <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                                <h4 className="text-2xl font-bold text-yellow-600">12</h4>
                                <p className="text-gray-600 text-sm">Certificates</p>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                                <h4 className="text-2xl font-bold text-purple-600">45h</h4>
                                <p className="text-gray-600 text-sm">Total Watch Time</p>
                            </div>
                        </div>
                        <div className="mt-8">
                            <h4 className="font-bold mb-4">Weekly Activity</h4>
                            <div className="h-32 bg-gray-50 rounded-xl flex items-end justify-between p-4 px-8">
                                {[40, 70, 30, 85, 50, 60, 90].map((h, i) => (
                                    <div key={i} className="w-8 bg-blue-200 rounded-t-lg hover:bg-blue-600 transition" style={{height: `${h}%`}}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* 3. SECURITY TAB */}
                {activeTab === 'security' && (
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Security Settings</h3>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="mb-4">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Current Password</label>
                                <input type="password" placeholder="••••••••" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                            </div>
                            <div className="mb-4">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">New Password</label>
                                <input type="password" placeholder="Enter new password" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                            </div>
                            <div className="mb-6">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Confirm New Password</label>
                                <input type="password" placeholder="Confirm new password" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                            </div>
                            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                                Update Password
                            </button>
                        </form>
                    </div>
                )}

            </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
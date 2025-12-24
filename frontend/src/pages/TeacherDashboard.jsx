import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import { Link } from 'react-router-dom';

const TeacherDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // O'qituvchi yaratgan kurslarni yuklash
  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const res = await api.get('/courses/my-created/');
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyCourses();
  }, []);

  if (loading) return <div className="text-center py-20">Yuklanmoqda...</div>;

  return (
  // bg-gray-50 o'rniga shunchaki div qoldiring
<div className="min-h-screen font-sans">
  <Navbar />
  <div className="max-w-7xl mx-auto px-4 py-8">
     <h1 className="text-white text-3xl font-bold">Dashboard</h1>
     
     {/* Stats qismi */}
     <div className="grid ...">
        <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-gray-400">Total Courses</h3>
            <p className="text-3xl font-bold text-white">5</p>
        </div>
        {/* ... boshqa kartalar ham glass-panel bo'lsin ... */}
     </div>

     {/* Kurslar ro'yxati */}
     <div className="grid ...">
        {courses.map(c => (
            <div className="glass-panel p-4 rounded-2xl hover:bg-white/10 transition">
                {/* ... kurs ma'lumotlari (text-gray-800 ni text-white qilishni unutmang) ... */}
                <h3 className="text-white font-bold">{c.title}</h3>
                <p className="text-blue-400 font-bold">{c.price}</p>
            </div>
        ))}
     </div>
  </div>
</div>
  )
};

export default TeacherDashboard;
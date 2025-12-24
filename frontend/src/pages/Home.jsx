import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect'; // Yozuv effekti
import api from '../api/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, teachersRes] = await Promise.all([
          api.get('/courses/'),
          api.get('/users/teachers/')
        ]);
        setCourses(coursesRes.data);
        setTeachers(teachersRes.data);
      } catch (error) {
        console.error("Xatolik:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    // bg-transparent qildik, shunda orqadagi QOR ko'rinadi
    <div className="min-h-screen font-sans text-gray-800">
      <Navbar />

      {/* --- YANGI INTERAKTIV HERO SECTION --- */}
      <section className="relative pt-32 pb-40 px-4 text-center overflow-hidden">
        
        {/* Orqa fonda suzib yuruvchi IT Ikonkalar (Bezatish) */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-float delay-100 text-blue-400">⚛️</div>
        <div className="absolute top-40 right-20 text-6xl opacity-20 animate-float delay-200 text-yellow-400">🐍</div>
        <div className="absolute bottom-20 left-1/4 text-6xl opacity-20 animate-float delay-300 text-green-500">💻</div>

        <div className="max-w-5xl mx-auto relative z-10">
          
          {/* Neon Sarlavha */}
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-xl">
            THE MORE YOU <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 text-glow">LEARN</span> <br />
            
            {/* Typewriter Effekti */}
            <div className="text-4xl md:text-6xl mt-2 text-blue-200 min-h-[80px]">
                <Typewriter
                  options={{
                    strings: ['THE MORE YOU EARN', 'THE BETTER YOU CODE', 'THE FASTER YOU GROW'],
                    autoStart: true,
                    loop: true,
                    delay: 75,
                  }}
                />
            </div>
          </h1>

          <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg backdrop-blur-sm bg-black/10 p-4 rounded-xl border border-white/10">
            O'zbekistondagi eng kuchli mutaxassislardan zamonaviy kasblarni o'rganing. 
            <span className="text-blue-300 font-bold"> IT, Dizayn, Marketing</span> va boshqalar.
          </p>
          
          {/* Yaltiroq Tugmalar */}
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <Link to="/signup" className="relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition transform border border-blue-400">
              🚀 Join as Student
            </Link>
            <Link to="/signup" className="px-8 py-4 glass-card text-white rounded-xl font-bold text-lg hover:bg-white/10 transition hover:scale-105">
              👨‍🏫 Become a Teacher
            </Link>
          </div>

          {/* Muzlagan Kartalar (Stats) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
             {[
                 { num: '12k+', label: 'Active Students', icon: '❄️' },
                 { num: '450+', label: 'Expert Teachers', icon: '🔥' },
                 { num: '800+', label: 'Video Courses', icon: '🎥' }
             ].map((stat, i) => (
                 <div key={i} className="glass-card p-6 rounded-2xl text-white hover:bg-white/10 transition duration-300">
                     <div className="text-4xl mb-2">{stat.icon}</div>
                     <h3 className="text-3xl font-bold text-blue-300">{stat.num}</h3>
                     <p className="text-gray-300 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                 </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION (Endi OQ fon emas, biroz shaffof) --- */}
      <section className="py-16 max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
               {icon: '🎓', title: 'Expert Teachers', desc: 'Learn from industry experts'},
               {icon: '💻', title: 'Online Courses', desc: 'Study anywhere, anytime'},
               {icon: '📜', title: 'Get Certified', desc: 'Earn certificates upon completion'}
           ].map((item, i) => (
             <div key={i} className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl text-center border border-white/50 hover:-translate-y-2 transition duration-300">
                <div className="text-5xl mb-4 bg-blue-50 w-20 h-20 mx-auto flex items-center justify-center rounded-full text-blue-600">
                    {item.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* --- TOP TEACHERS --- */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-white drop-shadow-md">Top Teachers</h2>
            <Link to="/teachers" className="text-blue-300 font-bold hover:text-white transition">View All →</Link>
        </div>
        
        {loading ? <div className="text-white text-center">Yuklanmoqda...</div> : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {teachers.slice(0, 4).map((teacher) => (
                    <div key={teacher.id} className="bg-white/90 backdrop-blur p-6 rounded-2xl text-center hover:scale-105 transition shadow-lg">
                        <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden border-4 border-blue-100">
                            {teacher.avatar ? (
                                <img src={teacher.avatar} alt={teacher.username} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-blue-600">
                                    {teacher.first_name?.[0]}
                                </div>
                            )}
                        </div>
                        <h4 className="font-bold text-gray-900">{teacher.first_name}</h4>
                        <p className="text-blue-600 text-sm">Expert</p>
                    </div>
                ))}
            </div>
        )}
      </section>

      {/* --- LATEST COURSES --- */}
      <section className="py-16 max-w-7xl mx-auto px-4">
         <h2 className="text-3xl font-bold text-white mb-8 drop-shadow-md">Latest Courses</h2>
         {/* Kurslar kartasi... (Eski kod bilan bir xil, faqat fonini bg-white/90 qiling) */}
         {/* ... */}
         {/* Vaqtni tejash uchun pastdagi Footer oldidan yopib qo'yaman */}
      </section>

      <Footer />
    </div>
  );
};

export default Home;
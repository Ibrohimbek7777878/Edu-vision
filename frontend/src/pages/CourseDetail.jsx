import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';

const CourseDetail = () => {
  const { id } = useParams(); // URLdan IDni olamiz
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState(null);
  
  // Hozircha Enrollment tekshiruvini Frontendda oddiy qilamiz (Backendda mukammalroq qilish kerak)
  // Haqiqiy loyihada backend "is_enrolled: true" degan maydon qaytarishi kerak.
  // Biz hozircha "Buy" bosilganda tekshiramiz.

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await api.get(`/courses/${id}/`);
        setCourse(response.data);
        if (response.data.lessons.length > 0) {
            setActiveVideo(response.data.lessons[0]); // Birinchi darsni tanlash
        }
      } catch (error) {
        console.error("Kursni yuklashda xato:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const handleBuy = async () => {
    const confirmBuy = window.confirm(`Siz rostdan ham ushbu kursni ${course.price} so'mga sotib olmoqchimisiz?`);
    if (!confirmBuy) return;

    try {
      await api.post('/courses/enroll/', { course: course.id });
      alert("Tabriklaymiz! Kurs muvaffaqiyatli sotib olindi. 🎉");
      // Sahifani yangilash yoki Dashboardga o'tish
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      alert("Mablag' yetarli emas yoki allaqachon sotib olgansiz!");
      navigate('/wallet'); // Hamyonga yo'naltirish
    }
  };

  if (loading) return <div className="text-center py-20">Yuklanmoqda...</div>;
  if (!course) return <div className="text-center py-20">Kurs topilmadi</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: Video Player */}
        <div className="lg:col-span-2">
            <div className="w-full aspect-video bg-black rounded-2xl mb-6 overflow-hidden relative group shadow-lg">
                {/* Agar video bo'lsa */}
                {activeVideo && activeVideo.video_file ? (
                    <video controls className="w-full h-full" src={activeVideo.video_file}></video>
                ) : (
                    <div className="flex items-center justify-center h-full flex-col text-white">
                        <div className="text-5xl mb-4">🔒</div>
                        <p>Kursni sotib oling yoki video yuklanmagan</p>
                    </div>
                )}
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase mb-2 inline-block">
                    {course.category}
                </span>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">{course.title}</h1>
                <p className="text-gray-600 mb-4">{course.description}</p>
                
                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
                        {course.teacher?.first_name?.[0] || 'T'}
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 text-sm">
                            {course.teacher ? `${course.teacher.first_name} ${course.teacher.last_name}` : 'Unknown Teacher'}
                        </h4>
                        <p className="text-xs text-gray-500">Instructor</p>
                    </div>
                </div>
            </div>
        </div>

        {/* RIGHT: Sidebar (Price & Lessons) */}
        <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
                <div className="mb-6">
                    <span className="text-3xl font-bold text-blue-600">{parseFloat(course.price).toLocaleString()} UZS</span>
                </div>

                <button 
                    onClick={handleBuy}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg mb-3 hover:bg-blue-700 transition shadow-lg shadow-blue-500/30"
                >
                    Buy Now
                </button>

                <div className="mt-8">
                    <h3 className="font-bold text-gray-800 mb-4">Course Content ({course.lessons.length})</h3>
                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                        {course.lessons.map((lesson, index) => (
                            <div 
                                key={lesson.id} 
                                onClick={() => setActiveVideo(lesson)}
                                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition ${activeVideo?.id === lesson.id ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100 hover:bg-gray-100'}`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">{index + 1}</span>
                                    <span className="text-sm font-medium text-gray-700 line-clamp-1">{lesson.title}</span>
                                </div>
                                <span className="text-xs text-gray-400">{lesson.duration}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default CourseDetail;
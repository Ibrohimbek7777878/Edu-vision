import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/courses/')
           .then(res => {
               setCourses(res.data);
               setLoading(false);
           })
           .catch(err => {
               console.error(err);
               setLoading(false);
           });
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">All Courses</h1>
                
                {loading ? <p>Yuklanmoqda...</p> : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {courses.length > 0 ? courses.map(course => (
                            <Link to={`/course/${course.id}`} key={course.id} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition group block border border-gray-100">
                                <div className="h-48 bg-gray-200 rounded-xl mb-4 overflow-hidden relative">
                                    {course.thumbnail ? (
                                        <img src={course.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt={course.title} />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">Rasm yo'q</div>
                                    )}
                                </div>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2 py-1 rounded uppercase">{course.category}</span>
                                    <span className="font-bold text-blue-600">{parseFloat(course.price).toLocaleString()} UZS</span>
                                </div>
                                <h3 className="font-bold text-lg text-gray-800 mb-1">{course.title}</h3>
                                <p className="text-sm text-gray-500">
                                    By: {course.teacher ? course.teacher.first_name : 'Unknown'}
                                </p>
                            </Link>
                        )) : (
                            <p>Hozircha kurslar mavjud emas.</p>
                        )}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Courses;
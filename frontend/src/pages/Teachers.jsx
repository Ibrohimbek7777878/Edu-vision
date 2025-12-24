import React, { useState, useEffect } from 'react';
import api from '../api/api';
import Navbar from '../components/Navbar';

const Teachers = () => {
    const [teachers, setTeachers] = useState([]);

    useEffect(() => {
        api.get('/users/teachers/').then(res => setTeachers(res.data));
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-8">Our Expert Teachers</h1>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {teachers.map(teacher => (
                        <div key={teacher.id} className="p-6 border rounded-xl text-center shadow-sm">
                            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                                {teacher.avatar && <img src={teacher.avatar} className="w-full h-full object-cover" />}
                            </div>
                            <h3 className="font-bold">{teacher.first_name} {teacher.last_name}</h3>
                            <p className="text-sm text-gray-500">@{teacher.username}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Teachers;
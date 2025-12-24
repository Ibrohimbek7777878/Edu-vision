import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

const UploadCourse = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'it',
    thumbnail: null // Fayl uchun
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, thumbnail: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Rasmlarni yuborish uchun FormData ishlatish SHART
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    if (formData.thumbnail) {
        data.append('thumbnail', formData.thumbnail);
    }

    try {
      await api.post('/courses/', data, {
        headers: { 'Content-Type': 'multipart/form-data' } // Muhim header
      });
      alert("Kurs muvaffaqiyatli yaratildi! 🎉");
      navigate('/teacher-dashboard');
    } catch (error) {
      console.error(error);
      alert("Xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Create New Course</h1>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Course Title</label>
                <input required type="text" name="title" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="e.g. Python for Beginners" />
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea required name="description" onChange={handleChange} rows="4" className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="What will students learn?"></textarea>
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Price (UZS)</label>
                    <input required type="number" name="price" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="150000" />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                    <select name="category" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3">
                        <option value="it">IT & Programming</option>
                        <option value="design">Design</option>
                        <option value="marketing">Marketing</option>
                        <option value="business">Business</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Thumbnail Image</label>
                <input type="file" onChange={handleFileChange} className="w-full border border-gray-300 rounded-lg p-2" accept="image/*" />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">
                {loading ? 'Yuklanmoqda...' : 'Create Course'}
            </button>
        </form>
      </div>
    </div>
  );
};

export default UploadCourse;
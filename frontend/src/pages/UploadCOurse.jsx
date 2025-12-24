import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

const UploadCourse = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', price: '', category: 'it', thumbnail: null
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setFormData({ ...formData, thumbnail: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    if (formData.thumbnail) data.append('thumbnail', formData.thumbnail);

    try {
      await api.post('/courses/', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate('/teacher-dashboard');
    } catch (error) { alert("Xatolik!"); } 
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Create New Course</h1>

        <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-2xl space-y-6">
            <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Course Title</label>
                <input required type="text" name="title" onChange={handleChange} className="w-full rounded-lg px-4 py-3 glass-input" placeholder="e.g. Python for Beginners" />
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Description</label>
                <textarea required name="description" onChange={handleChange} rows="4" className="w-full rounded-lg px-4 py-3 glass-input" placeholder="What will students learn?"></textarea>
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-bold text-gray-300 mb-2">Price (UZS)</label>
                    <input required type="number" name="price" onChange={handleChange} className="w-full rounded-lg px-4 py-3 glass-input" placeholder="150000" />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-300 mb-2">Category</label>
                    <select name="category" onChange={handleChange} className="w-full rounded-lg px-4 py-3 glass-input text-gray-800">
                        <option value="it">IT & Programming</option>
                        <option value="design">Design</option>
                        <option value="marketing">Marketing</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Thumbnail Image</label>
                <input type="file" onChange={handleFileChange} className="w-full rounded-lg p-2 glass-input" accept="image/*" />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-500 transition shadow-lg">
                {loading ? 'Creating...' : 'Create Course'}
            </button>
        </form>
      </div>
    </div>
  );
};

export default UploadCourse;
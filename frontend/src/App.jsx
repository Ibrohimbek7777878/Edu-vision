import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DynamicBackground from './components/DynamicBackground'; // Importni tekshiring

// Sahifalar
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Onboarding from './pages/Onboarding';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import CourseDetail from './pages/CourseDetail';
import Profile from './pages/Profile';
import LiveStream from './pages/LiveStream';
import Messages from './pages/Messages';
import UploadCourse from './pages/UploadCOurse';
import Wallet from './pages/Wallet';
import Teachers from './pages/Teachers';
import Courses from './pages/Courses';
import NotFound from './pages/NotFound'; // <--- 404 Sahifa (hozir yaratamiz)

function App() {
  return (
    <div className="App relative min-h-screen">
      
      {/* 1. ORQA FON (Routes dan TASHQARIDA bo'lishi shart!) */}
      <DynamicBackground />

      {/* 2. ASOSIY SAHIFALAR */}
      <div className="relative z-10">
          <Routes>
            {/* Asosiy */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/onboarding" element={<Onboarding />} />
            
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/courses" element={<Courses />} />

            {/* Talaba */}
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/live" element={<LiveStream />} />

            {/* O'qituvchi */}
            <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
            <Route path="/upload" element={<UploadCourse />} />

            {/* 404 - Not Found (Eng oxirida bo'lishi kerak) */}
            <Route path="*" element={<NotFound />} />
          </Routes>
      </div>
    </div>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';

const LiveStream = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [myUserId, setMyUserId] = useState(null);

  useEffect(() => {
    // User ID ni olish
    api.get('/users/profile/').then(res => setMyUserId(res.data.id));

    // Chatni yuklash va yangilab turish
    const fetchChat = async () => {
        try {
            const res = await api.get('/communication/messages/');
            setMessages(res.data);
        } catch (e) { console.error(e) }
    };
    
    fetchChat();
    const interval = setInterval(fetchChat, 3000); // Har 3 soniyada yangilash
    return () => clearInterval(interval);
  }, []);

  const handleSend = async () => {
      if(!input.trim()) return;
      try {
          await api.post('/communication/messages/', { 
              content: input, 
              receiver: myUserId // Test uchun o'zimizga
          });
          setInput('');
      } catch (e) { console.error(e) }
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-80px)]">
        
        {/* MAIN VIDEO AREA (Simulyatsiya) */}
        <div className="lg:col-span-3 flex flex-col">
            <div className="flex-1 bg-black rounded-2xl relative overflow-hidden flex items-center justify-center mb-4 border border-gray-700 group">
                {/* Bu yerda haqiqiy video bo'lishi mumkin */}
                <div className="text-center">
                    <p className="text-gray-500 mb-4">Live Stream Demo Video</p>
                    <div className="animate-pulse w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto">
                        ▶
                    </div>
                </div>
                
                <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded text-xs font-bold animate-pulse">
                    ● LIVE
                </div>
                <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded text-xs backdrop-blur-sm">
                    👁️ 124 watching
                </div>
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold mb-2">Web Development Masterclass - Live</h1>
                    <p className="text-gray-400 text-sm">Join us for an advanced session on React hooks.</p>
                </div>
            </div>
        </div>

        {/* LIVE CHAT SIDEBAR (Backendga ulangan) */}
        <div className="lg:col-span-1 bg-gray-800 rounded-2xl border border-gray-700 flex flex-col overflow-hidden h-full max-h-[600px] lg:max-h-full">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                <h3 className="font-bold">Live Chat</h3>
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col-reverse">
                {/* flex-col-reverse: Yangi xabarlar pastda turishi uchun */}
                {[...messages].reverse().map((msg) => (
                    <div key={msg.id} className="text-sm">
                        <div className="flex items-baseline gap-2 mb-1">
                            <span className={`font-bold text-xs ${msg.sender.id === myUserId ? 'text-blue-400' : 'text-gray-300'}`}>
                                {msg.sender.username}
                            </span>
                            <span className="text-gray-600 text-[10px]">
                                {new Date(msg.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
                            </span>
                        </div>
                        <p className="text-gray-200 bg-gray-700/50 p-2 rounded-lg inline-block">{msg.content}</p>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t border-gray-700">
                <div className="relative">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a message..." 
                        className="w-full bg-gray-700 text-white rounded-lg pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button 
                        onClick={handleSend}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-500 hover:text-white"
                    >
                        ➤
                    </button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default LiveStream;
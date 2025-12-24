import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Login qilgan userning ID sini olamiz (xabarni kim yozganini ajratish uchun)
  // Bu oddiy usul, haqiqiy loyihada UserContext ishlatiladi
  const [myUserId, setMyUserId] = useState(null);

  useEffect(() => {
    // 1. Profilni olib ID ni bilib olamiz
    api.get('/users/profile/').then(res => setMyUserId(res.data.id));

    // 2. Xabarlarni yuklaymiz
    fetchMessages();
    
    // Har 5 sekundda yangi xabar bormi tekshirish (Real-time simulation)
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
        const res = await api.get('/communication/messages/');
        setMessages(res.data);
    } catch (err) {
        console.error(err);
    } finally {
        setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    try {
        // Backendga yuborish
        // Hozircha "receiver" ni static (masalan ID=1) qilib turamiz yoki ochiq qoldiramiz.
        // Backendda `receiver` majburiy bo'lsa, birorta user ID bering. 
        // Agar modelda `receiver` null=True bo'lsa, shunday ketadi.
        // Bizning modelda receiver majburiy edi. Keling, o'zimizga o'zimiz yozamiz (Test uchun)
        
        await api.post('/communication/messages/', { 
            content: input,
            receiver: myUserId // O'zimizga (Test rejimi)
        });
        
        setInput('');
        fetchMessages(); // Darhol yangilash
    } catch (err) {
        alert("Xabar yuborishda xatolik");
        console.error(err);
    }
  };
// ... importlar ...
// Return qismini o'zgartiring:

return (
    <div className="h-screen flex flex-col font-sans">
      <Navbar /> {/* Navbar ham o'zgaradi, pastda ko'ramiz */}
      
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-6 h-[calc(100vh-80px)]">
        <div className="glass-panel rounded-2xl flex flex-col h-full overflow-hidden">
            
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                <h3 className="font-bold text-white">Global Chat</h3>
                <span className="text-xs text-green-400 font-bold">● Online</span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => {
                    const isMe = msg.sender.id === myUserId;
                    return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] p-3 rounded-2xl text-sm backdrop-blur-sm ${
                                isMe 
                                    ? 'bg-blue-600 text-white rounded-br-none shadow-lg shadow-blue-900/30' 
                                    : 'bg-white/10 border border-white/10 text-gray-200 rounded-bl-none'
                            }`}>
                                {!isMe && <p className="text-xs font-bold text-blue-300 mb-1">{msg.sender.username}</p>}
                                <p>{msg.content}</p>
                                <span className="text-[10px] block text-right mt-1 opacity-60">
                                    {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-white/5">
                <div className="flex items-center gap-2">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder="Type a message..." 
                        className="flex-1 rounded-xl px-4 py-3 glass-input placeholder-gray-400"
                    />
                    <button onClick={sendMessage} className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-500 transition">
                        ➤
                    </button>
                </div>
            </div>

        </div>
      </div>
    </div>
);
};

export default Messages;
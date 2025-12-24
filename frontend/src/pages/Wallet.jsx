import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';

const Wallet = () => {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState('');

  // 1. Hamyon balansini olish
  const fetchWallet = async () => {
    try {
      const response = await api.get('/payments/');
      setWallet(response.data);
    } catch (error) {
      console.error("Hamyonni yuklashda xato:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallet();
  }, []);

  // 2. Hisobni to'ldirish
  const handleTopUp = async () => {
    if (!amount) return;
    try {
      await api.post('/payments/topup/', { amount: parseInt(amount) });
      alert("Hisob to'ldirildi! 🎉");
      setAmount('');
      fetchWallet(); // Balansni yangilash
    } catch (error) {
      alert("Xatolik yuz berdi!");
    }
  };

  if (loading) return <div className="text-center text-white py-20">Yuklanmoqda...</div>;

  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">My Wallet</h1>

        {/* BALANCE CARD */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden mb-8 border border-white/20">
             <div className="relative z-10">
                 <span className="bg-white/20 px-3 py-1 rounded text-xs font-bold backdrop-blur-sm">● Available Balance</span>
                 <h2 className="text-5xl font-bold mt-4 mb-2">
                    {wallet ? parseFloat(wallet.balance).toLocaleString() : '0'} 
                    <span className="text-2xl font-normal opacity-80 ml-2">{wallet?.currency || 'UZS'}</span>
                 </h2>
             </div>
        </div>

        {/* TOP UP FORM */}
        <div className="glass-panel p-8 rounded-2xl mb-8">
             <h3 className="font-bold text-white mb-6">Top Up Wallet</h3>
             <div className="flex gap-4">
                 <div className="flex-1">
                     <label className="block text-xs font-bold text-gray-300 uppercase mb-2">Amount (UZS)</label>
                     <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="100000" 
                        className="w-full rounded-lg px-4 py-3 glass-input font-bold text-lg" 
                     />
                 </div>
                 <button 
                    onClick={handleTopUp}
                    className="self-end bg-green-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-green-600 transition h-[52px]"
                 >
                     Top Up +
                 </button>
             </div>
        </div>

        {/* TRANSACTIONS HISTORY */}
        <div className="glass-panel rounded-2xl p-6">
             <h3 className="font-bold text-white mb-6">Transaction History</h3>
             <div className="space-y-4">
                 {wallet && wallet.transactions && wallet.transactions.length > 0 ? (
                    wallet.transactions.map((tr) => (
                        <div key={tr.id} className="flex justify-between items-center p-4 border border-white/10 bg-white/5 rounded-xl">
                            <div>
                                <h4 className="font-bold text-white text-sm capitalize">{tr.transaction_type}</h4>
                                <p className="text-xs text-gray-400">{new Date(tr.created_at).toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                                <p className={`font-bold text-sm ${tr.transaction_type === 'deposit' ? 'text-green-400' : 'text-red-400'}`}>
                                    {tr.transaction_type === 'deposit' ? '+' : '-'}{parseFloat(tr.amount).toLocaleString()} UZS
                                </p>
                                <span className="text-xs bg-white/10 text-gray-300 px-2 py-0.5 rounded">{tr.status}</span>
                            </div>
                        </div>
                    ))
                 ) : (
                    <p className="text-gray-500 text-center">No transactions yet.</p>
                 )}
             </div>
        </div>

      </div>
    </div>
  );
};

export default Wallet;
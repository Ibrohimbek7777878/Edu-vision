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

  // 2. Hisobni to'ldirish (Top Up)
  const handleTopUp = async () => {
    if (!amount) return;
    try {
      await api.post('/payments/topup/', { amount: parseInt(amount) });
      alert("Hisob muvaffaqiyatli to'ldirildi! 🎉");
      setAmount('');
      fetchWallet(); // Balansni yangilash
    } catch (error) {
      alert("Xatolik yuz berdi!");
    }
  };

  if (loading) return <div className="text-center py-20">Yuklanmoqda...</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Wallet</h1>

        {/* BALANCE CARD */}
        <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden mb-8">
             <div className="relative z-10">
                 <span className="bg-white/20 px-3 py-1 rounded text-xs font-bold backdrop-blur-sm">● Available Balance</span>
                 <h2 className="text-5xl font-bold mt-4 mb-2">
                    {wallet ? parseFloat(wallet.balance).toLocaleString() : '0'} 
                    <span className="text-2xl font-normal opacity-80 ml-2">{wallet?.currency || 'UZS'}</span>
                 </h2>
             </div>
        </div>

        {/* TOP UP FORM */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
             <h3 className="font-bold text-gray-800 mb-6">Top Up Wallet</h3>
             <div className="flex gap-4">
                 <div className="flex-1">
                     <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Amount (UZS)</label>
                     <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="100000" 
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 font-bold text-lg" 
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
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
             <h3 className="font-bold text-gray-800 mb-6">Transaction History</h3>
             <div className="space-y-4">
                 {wallet && wallet.transactions && wallet.transactions.length > 0 ? (
                    wallet.transactions.map((tr) => (
                        <div key={tr.id} className="flex justify-between items-center p-4 border border-gray-100 rounded-xl">
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm capitalize">{tr.transaction_type}</h4>
                                <p className="text-xs text-gray-400">{new Date(tr.created_at).toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                                <p className={`font-bold text-sm ${tr.transaction_type === 'deposit' ? 'text-green-500' : 'text-red-500'}`}>
                                    {tr.transaction_type === 'deposit' ? '+' : '-'}{parseFloat(tr.amount).toLocaleString()} UZS
                                </p>
                                <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">{tr.status}</span>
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
import { useNavigate } from "react-router-dom";
import { CheckCircle, ChevronRight, ArrowUpRight, Plus, Info } from "lucide-react";
import { getBalance, getLastTransaction } from "../../utils/storage";
import { useEffect, useState } from "react";

const BalanceScreen = () => {
  const navigate = useNavigate();
  const [balance, setBalanceState] = useState(getBalance());
  const [lastTx, setLastTx] = useState(getLastTransaction());

  const recentTransfers = [
    { username: "@Maydeed", id: "115/2076 10:30:47", amount: "USD 5,000.00" },
    { username: "@Peribfssal", id: "meee26203029", amount: "USD 3,200.00" },
    { username: "@Zaza", id: "hi 32016301014", amount: "USD 1,500.00" },
  ];

  // Prepend last transaction if it exists
  const allTransfers = lastTx
    ? [{ username: lastTx.recipient, id: lastTx.date, amount: `USD ${parseFloat(lastTx.amount).toLocaleString("en-US", { minimumFractionDigits: 2 })}` }, ...recentTransfers]
    : recentTransfers;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fbe8f1] via-[#f5deea] to-[#f1d2e2] text-[#23151e] flex flex-col max-w-md mx-auto relative overflow-hidden font-sans">
      {/* Header with Profile and Title */}
      <div className=" px-5 pt-3 pb-4 flex justify-center">
        <h1 className="text-sm font-bold text-gray-800">LIVE rewards</h1>

      </div>

      {/* Identity Verified Section */}
      <div className="mx-5 mb-4 backdrop-blur-sm rounded-xl p-3 border border-white/40">
        <div className="flex items-start gap-2">
          <div>
            <p className="text-[15px] font-bold text-gray-800 leading-tight">Identity verified</p>
            <p className="text-[12px] text-gray-500 font-medium">Your identity is verified. You can continue with transactions.</p>
          </div>
        </div>
      </div>

      {/* Duel Stats Cards */}
      <div className="mx-5 px-2 py-2 flex gap-3 mb-6 border border-white/20 shadow-sm transition-transform active:scale-[0.98]">
        <div className="flex-1 rounded-2xl p-4 border border-white/60 shadow-sm transition-transform active:scale-[0.98]">
          <p className="text-[12px] font-bold text-gray-400 mb-1">Available rewards</p>
          <p className="text-sm font-black text-gray-800">USD{balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="flex-1 rounded-2xl p-4">
          <p className="text-[12px] font-bold text-gray-400 mb-1">Upcoming rewards</p>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-[#ff4d6a]/20 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ff4d6a]" />
            </div>
            <p className="text-sm font-black text-[#8a6178] ">USD52,800.00</p>
          </div>
        </div>
      </div>

      {/* Main Large Balance */}
      <div className="mx-5 mb-8 text-center">
        <p className="text-[11px] font-bold text-gray-400 mb-2">Available rewards</p>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-xs font-black text-gray-800 translate-y-[-10px]">USD</span>
          <h2 className="text-3xl font-black tracking-tighter text-gray-900">{Math.floor(balance).toLocaleString("en-US")}</h2>
          <span className="text-sm font-black text-gray-500">.00</span>
        </div>
        <p className="text-[10px] text-gray-400 mt-1 font-medium italic">≈ GBP{(balance * 0.563).toLocaleString("en-US", { minimumFractionDigits: 2 })} <Info className="inline w-2.5 h-2.5 ml-0.5" /></p>
      </div>

      {/* Action Buttons */}
      <div className="mx-5 space-y-3 mb-6">
        <button
          onClick={() => navigate("/amount")}
          className="w-full h-14 bg-red-500 rounded-full flex items-center justify-center px-6 shadow-lg shadow-[#fe2c55]/20 active:scale-[0.98] transition-all group"
        >
          <span className="text-white font-black text-base uppercase tracking-wider texxt-center">Transfer</span>
        </button>

        <button className="w-full h-14  rounded-full flex items-center justify-center px-6 shadow-sm active:scale-[0.98] transition-all group opacity-80 decoration-transparent">
          <span className="text-gray-800 font-black text-base uppercase tracking-wider">Exchange</span>
        </button>
      </div>

      {/* Transfer Limit Section */}
      <div className="mx-6 mb-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-[11px] font-bold text-gray-800">Daily transfer limit (Remain/Total)</p>
            <p className="text-[10px] text-[#8a6178] font-bold hover:underline cursor-pointer">How to increase transfer limit? {'>'}</p>
          </div>
          <p className="text-xs font-black text-gray-900">$6.5M/$10.0M</p>
        </div>
      </div>

      {/* Recent Activity List */}
      <div className="mx-6 flex-1">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-black text-gray-800 pb-0.5">Transactions</p>
          {/* <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">History</p> */}
        </div>

        <div className="space-y-4">
          {allTransfers.map((t, idx) => (
            <div
              key={idx}
              onClick={() => navigate("/amount")}
              className="flex items-center gap-3 active:bg-white/20 p-1 rounded-lg transition-colors cursor-pointer group"
            >
              <div className="flex-1">
                <p className="text-[13px] font-bold text-gray-800 tracking-tight">Transfer to {t.username}</p>
                <p className="text-[10px] text-gray-400 font-medium tracking-tight">{t.id}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-bold text-gray-800 tracking-tight">-{t.amount}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BalanceScreen;

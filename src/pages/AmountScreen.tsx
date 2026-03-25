import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getBalance, setBalance, saveTransaction } from "../../utils/storage";

const randomFollowers = () => Math.floor(10 + Math.random() * 190);

const AmountScreen = () => {
  const navigate = useNavigate();
  const [transferName, setTransferName] = useState("");
  const [isHandleLoading, setIsHandleLoading] = useState(true);
  const [followers, setFollowers] = useState(() => randomFollowers());
  const [isProcessing, setIsProcessing] = useState(false);
  const [amount, setAmount] = useState("");
  const [progress, setProgress] = useState(0);

  const trimmedHandle = transferName.trim();
  const displayHandle = trimmedHandle || "Maydeed";

  const handleTransferChange = (value: string) => {
    setTransferName(value);
    setIsHandleLoading(true);
  };

  const handleAmountChange = (value: string) => {
    const numericOnly = value.replace(/[^\d.]/g, "");
    const parts = numericOnly.split(".");
    const sanitized =
      parts.length > 1 ? `${parts[0]}.${parts.slice(1).join("")}` : parts[0];
    setAmount(sanitized);
  };

  useEffect(() => {
    setIsHandleLoading(true);
    const id = setTimeout(() => {
      setFollowers(randomFollowers());
      setIsHandleLoading(false);
    }, 4000);
    return () => clearTimeout(id);
  }, [transferName]);

  useEffect(() => {
    if (!isProcessing) {
      setProgress(0);
      return;
    }
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / 3000) * 100, 100);
      setProgress(p);
      if (p >= 100) clearInterval(interval);
    }, 30);

    const timer = setTimeout(() => {
      const currentBalance = getBalance();
      const transferAmount = parseFloat(amount) || 0;
      setBalance(currentBalance - transferAmount);
      
      saveTransaction({
        recipient: displayHandle,
        amount: transferAmount,
        date: new Date().toLocaleString("en-US", { 
          month: 'numeric', 
          day: 'numeric', 
          year: 'numeric', 
          hour: 'numeric', 
          minute: '2-digit', 
          second: '2-digit', 
          hour12: false 
        }).replace(',', '')
      });
      
      navigate("/confirmation");
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [isProcessing, navigate, amount, displayHandle]);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col border-[#e8ceda] bg-gradient-to-b from-[#fbe8f1] via-[#f5deea] to-[#f1d2e2]  text-[#23151e]">
      {/* Top bar */}
      <div className="px-5 pt-5 pb-5">
        <p className="text-lg text-center font-bold">
          Transfer
        </p>
      </div>

      <div className="px-5 space-y-5 to-[#f2d5e1]">
        {/* Payment method card */}
        <div className=" overflow-hidden">
          <div className="px-4 pt-4 pb-2">
            <p className="text-sm font-semibold text-[#6c4a5d]">Payment method</p>
          </div>
          <div className="px-4 pb-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                >
                  <path d="M15 3c1.3 1.4 2.8 2.3 4.5 2.4v3.2c-1.6-.1-3-.6-4.5-1.5v5.9c0 3.6-2.7 6.6-6.2 7.1-2 .2-3.8-.2-5.3-1.6-1.5-1.5-1.8-3.3-1.6-5.3.5-3.4 3.5-6.2 7.1-6.2.5 0 1 .1 1.5.2v3.2c-.5-.2-.9-.3-1.4-.3-1.8 0-3.1 1.3-3.1 3.1 0 1.8 1.3 3.1 3.1 3.1 1.8 0 3.1-1.3 3.1-3.1V3h2.8Z" />
                </svg>
              </span>
              <p className="text-[14px]  tracking-wide fon-bold">
                Transfer name (Username Details)
              </p>
            </div>

            <div className="relative mt-2">
              <input
                value={transferName}
                onChange={(e) => handleTransferChange(e.target.value)}
                placeholder="Enter username"
                className="w-full rounded-2xl px-4 pr-10 py-3 border border-[#8a6176] bg-gradient-to-b from-[#f9ecf2] via-[#f5e0e9] to-[#f2d5e1] text-base font-semibold text-[#2e1c2b] shadow-inner outline-none placeholder:text-[#c09ab0]"
              />
              {isHandleLoading && (
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-block h-4 w-4 rounded-full border-2 border-[#a26d85] border-t-transparent animate-spin"
                  aria-label="Loading username"
                />
              )}
            </div>
          </div>
          <div className="px-4 pb-4">
            {!isHandleLoading && trimmedHandle && (
              <div className="flex items-center gap-3 px-3 py-3">
                <div className="w-11 h-11 rounded-full bg-black border border-white/80 shadow-inner overflow-hidden">
                  <img
                    src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(transferName || 'default')}`}
                    alt={displayHandle}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#2e1c2b]">Maydeed Escobar Bravo</p>
                      <p className="text-xs text-[#a26d85]">@{displayHandle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-[#a26d85]">Followers</p>
                      <p className="text-sm font-semibold text-[#2e1c2b]">
                        {followers.toLocaleString("en-US")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-2 flex items-center justify-between text-[11px] text-[#a26d85]">
              <span>Daily transfer limit (Remain/Total)</span>
              <span className="font-semibold text-black">-5,863,238 / 10.0M</span>
            </div>

          </div>
        </div>

        <div className="rounded-2xl backdrop-blur-md px-4 py- space-y-3">
          <p className="text-sm font-semibold text-[#6c4a5d]">
            Payment amount
          </p>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#fbe8f1] via-[#f5deea] to-[#f1d2e2] shadow-sm px-4 py-3">
            <input
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder="0"
              inputMode="decimal"
              className="w-full bg-transparent text-3xl font-semibold text-[#2e1c2b] tracking-tight outline-none pl-7"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#a26d85]">
              USD
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-b p-2 from-[#fbe8f1] via-[#f5deea] to-[#f1d2e2] shadow-sm">
            <p className="text-[11px] text-[#a26d85]">
              Estimated amount you receive{" "}
              <span className="inline-flex items-center justify-center w-3 h-3 rounded-full border border-[#a26d85] text-[10px]">
                2
              </span>
            </p>
            <p className=" text-xl font-semibold text-[#2e1c2b]">
              USD {(parseFloat(amount) * 0.8 || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>

        </div>

        {/* Activity card */}
        <div className="rounded-2xl  px-4 py-4 space-y-3">

          <p className="text-[11px] text-[#a26d85] underline-offset-2">
            TikTok <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span> Payment transactions...
          </p>
        </div>
      </div>

      <div className=" px-5 pb-8 pt-4">
        {isProcessing && (
          <>
            <p className="text-center text-xs font-semibold text-[#a26d85]">Processing transfer...</p>
            <div className="mt-3 h-2 w-full rounded-full bg-white/60 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        )}
        {!isProcessing && (
          <button
            disabled={isHandleLoading || !trimmedHandle}
            onClick={() => setIsProcessing(true)}
            className={`w-full rounded-full font-semibold py-4 transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed ${!isHandleLoading && trimmedHandle
              ? "bg-gradient-to-r from-red-600 to-red-400 text-white shadow-[0_12px_30px_-16px_rgba(220,38,38,0.6)]"
              : "bg-gradient-to-r from-[#d3577f] to-[#f2b3cd] text-white shadow-[0_12px_30px_-16px_rgba(211,87,127,0.6)]"
              }`}
          >
            Confirm transfer
          </button>
        )}
      </div>
    </div>
  );
};

export default AmountScreen;
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, Copy } from "lucide-react";
import { getLastTransaction } from "../../utils/storage";

const ConfirmationScreen = () => {
  const navigate = useNavigate();
  const lastTx = getLastTransaction();

  const amount = lastTx ? parseFloat(lastTx.amount) : 5888;
  const serviceFee = amount * 0.2;
  const receivedAmount = amount - serviceFee;

  const details = [
    { label: "Status", value: "Withdrawal complete", highlight: true },
    { label: "Payment method", value: `TikTok(@${lastTx?.recipient || "Peribfssal"})` },
    { label: "Service fee", value: `${serviceFee.toLocaleString("en-US", { minimumFractionDigits: 2 })} USD` },
    { label: "Estimated amount you receive", value: `${receivedAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })} USD` },
    { label: "Date & time", value: lastTx?.date || "03/15/2068 8:30:29 PM" },
    { label: "Arrival time", value: "30 Minutes" },
    { label: "Transaction ID", value: "1773606629551", copyable: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fbe8f1] via-[#f5deea] to-[#f1d2e2]  text-[#23151e] flex flex-col max-w-md mx-auto ">

      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex justify-center items-center">
        <h1 className="text-lg font-semibold">Transfer details</h1>
      </div>

      {/* Amount + Title */}
      <div className="flex flex-col items-center py-4">
        <p className="text-sm text-gray-500 mb-2">
          LIVE rewards transfer to TikTok
        </p>

        <div className="flex gap-2 relative">
          <p className="text-sm text-gray-500 absolute top-4 left-[-30px] text-[11px]"> USD </p>
          <h1 className="text-4xl font-bold text-black">
            {Math.floor(amount).toLocaleString("en-US")}
          </h1>
          <span className="text-sm text-gray-500 absolute top-4 right-[-20px] text-[11px]">.00</span>
        </div>
      </div>

      {/* Details Card */}
      <div className="mx-4 rounded-xl bg-gradient-to-b from-[#fbe8f1] via-[#f5deea] to-[#f1d2e2]  text-[#23151e] overflow-hidden">
        {details.map((d, i) => (
          <div key={d.label}>
            <div className="flex justify-between items-center px-4 py-3">
              <p className="text-xs text-gray-500">{d.label}</p>

              <div className="flex items-center gap-1.5">
                {d.highlight ? (
                  <span className="text-sm text-green-900 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    {d.value}
                  </span>
                ) : (
                  <span className="text-sm font-medium text-black">
                    {d.value}
                  </span>
                )}

                {d.copyable && (
                  <Copy className="w-3.5 h-3.5 text-gray-400" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Button */}
      <div className="px-4 mt-8 pb-6">
        <button
          onClick={() => navigate("/")}
          className="w-full bg-red-500 text-white py-4 rounded-full font-semibold text-sm active:scale-[0.98] transition"
        >
          Back to Rewards
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Need Help <span className="font-bold"> {'>'}</span>?
        </p>
      </div>
    </div>
  );
};

export default ConfirmationScreen;
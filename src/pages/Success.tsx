import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle, ArrowRight, Download } from "lucide-react";

// TEMP MOCK — replace with real API later
async function getTransactionDetails(tx: string) {
  return {
    plan: "Pro",
    billingCycle: "monthly",
    amount: 49900,
    nextBilling: new Date().toISOString(),
    paymentId: tx,
  };
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}

export default function Success() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const transactionId = params.get("tx");

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!transactionId) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const res = await getTransactionDetails(transactionId);
        setData(res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [transactionId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white">
        Loading payment details…
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        Invalid or expired transaction
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#312e81] to-[#020617]
      flex items-center justify-center px-4">

      <div className="relative w-full max-w-xl bg-white/95 backdrop-blur rounded-3xl p-10
        shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">

        {/* glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/30 blur-3xl rounded-full" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/30 blur-3xl rounded-full" />

        {/* icon */}
        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 rounded-full bg-green-500 flex items-center justify-center
            shadow-lg shadow-green-500/40">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-slate-900 mb-2">
          Payment Successful 🎉
        </h1>

        <p className="text-center text-slate-500 mb-8">
          Your subscription has been activated successfully
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 mb-8">
          <Detail label="Plan" value={data.plan} />
          <Detail label="Billing Cycle" value={data.billingCycle} />
          <Detail label="Amount Paid" value={`₹ ${(data.amount / 100).toFixed(2)}`} />
          <Detail
            label="Next Billing"
            value={new Date(data.nextBilling).toLocaleDateString()}
          />
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full flex items-center justify-center gap-2 rounded-xl
            bg-indigo-600 py-3 text-white font-semibold
            hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/30"
        >
          Start Using App
          <ArrowRight className="h-5 w-5" />
        </button>

        <button
          onClick={() =>
            window.open(
              `https://dashboard.razorpay.com/app/payments/${data.paymentId}`,
              "_blank"
            )
          }
          className="mt-4 w-full flex items-center justify-center gap-2
            rounded-xl border border-slate-300 py-3
            text-slate-700 font-medium hover:bg-slate-100 transition"
        >
          <Download className="h-5 w-5" />
          Download Receipt
        </button>
      </div>
    </div>
  );
}
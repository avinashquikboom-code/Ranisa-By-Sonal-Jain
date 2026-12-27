export default function PaymentSettingsPage() {
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">Payment Settings</h1>
      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-6 text-sm text-[#6D716B]">
        Configure Razorpay API keys via environment variables (<code className="text-[#064442]">RAZORPAY_KEY_ID</code>, <code className="text-[#064442]">RAZORPAY_KEY_SECRET</code>) before enabling live payments.
      </div>
    </div>
  );
}

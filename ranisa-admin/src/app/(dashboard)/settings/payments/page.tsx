import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";

export default function PaymentSettingsPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Payment Settings"
        subtitle="Manage Razorpay integration status and supported checkout methods."
      />
      <FormCard
        title="Gateway Configuration"
        description="Secret API keys must be stored securely in server environment variables."
        icon="ri-bank-card-line"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#FBF3DF] border border-[#B18B35]/35 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-[#064442]">Razorpay Gateway</p>
              <p className="text-xs text-[#77766F]">
                Keys masked — configure RAZORPAY_KEY_ID &amp; RAZORPAY_KEY_SECRET on backend.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-white border border-[#B18B35]/40 text-xs font-semibold text-[#B18B35]">
              Preview Mode
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { name: "UPI / GPay / PhonePe", icon: "ri-smartphone-line" },
              { name: "Credit / Debit Cards", icon: "ri-bank-card-2-line" },
              { name: "Net Banking", icon: "ri-bank-line" },
            ].map((m) => (
              <div
                key={m.name}
                className="p-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] flex items-center gap-3"
              >
                <i className={`${m.icon} text-xl text-[#064442]`} />
                <span className="text-xs font-semibold text-[#172D2B]">
                  {m.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </FormCard>
    </div>
  );
}

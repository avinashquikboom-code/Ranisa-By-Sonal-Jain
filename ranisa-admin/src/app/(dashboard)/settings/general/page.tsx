export default function GeneralSettingsPage() {
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">General Settings</h1>
      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-6 space-y-4 text-sm">
        <div>
          <label className="block text-xs font-semibold text-[#6D716B] mb-1">Brand Name</label>
          <input defaultValue="RANISA BY SONAL JAIN" className="w-full h-10 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF]" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#6D716B] mb-1">Contact Email</label>
          <input defaultValue="info@ranisabysonaljain.com" className="w-full h-10 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF]" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#6D716B] mb-1">Support Phone</label>
          <input defaultValue="+91 98765 43210" className="w-full h-10 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF]" />
        </div>
      </div>
    </div>
  );
}

export default function OutfitAttributesPage() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">
        Attributes (Size &amp; Color)
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5">
          <h2 className="font-display text-lg font-semibold text-[#064442] mb-3">Sizes</h2>
          <div className="flex flex-wrap gap-2">
            {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
              <span key={s} className="px-4 py-1.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] text-sm font-semibold text-[#064442]">{s}</span>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5">
          <h2 className="font-display text-lg font-semibold text-[#064442] mb-3">Colors</h2>
          <div className="flex flex-wrap gap-2">
            {["Deep Maroon", "Champagne Gold", "Deep Teal", "Ivory", "Emerald Green", "Royal Plum", "Dusty Rose"].map((c) => (
              <span key={c} className="px-3 py-1.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] text-xs font-medium text-[#172D2B]">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

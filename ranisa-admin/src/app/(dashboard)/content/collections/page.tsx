export default function ContentCollectionsPage() {
  const items = ["Bridal Lehengas", "Wedding Gowns", "Designer Sarees", "Chaniya Choli", "Party Wear", "Festive Wear"];
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">Collections CMS</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((name) => (
          <div key={name} className="bg-white rounded-2xl border border-[#E7DFCF] p-5 flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-[#064442]">{name}</span>
            <span className="text-xs font-semibold text-[#159447] bg-[#E8F6EE] px-2.5 py-0.5 rounded-full">Live</span>
          </div>
        ))}
      </div>
    </div>
  );
}

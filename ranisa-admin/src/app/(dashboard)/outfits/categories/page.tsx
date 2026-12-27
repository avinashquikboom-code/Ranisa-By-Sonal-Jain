export default function OutfitCategoriesPage() {
  const categories = [
    { name: "Bridal Lehengas", count: 18, img: "/images/categories/bridal-lehengas.jpg" },
    { name: "Wedding Gowns", count: 14, img: "/images/categories/wedding-gowns.jpg" },
    { name: "Designer Sarees", count: 16, img: "/images/categories/designer-sarees.jpg" },
    { name: "Chaniya Choli", count: 12, img: "/images/categories/chaniya-choli.jpg" },
    { name: "Party Wear", count: 15, img: "/images/categories/party-wear.jpg" },
    { name: "Festive Wear", count: 11, img: "/images/categories/festive-wear.jpg" },
  ];
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">
        Outfit Categories
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.name} className="bg-white rounded-2xl border border-[#E7DFCF] p-5 flex items-center justify-between">
            <div>
              <p className="font-display text-lg font-semibold text-[#064442]">{c.name}</p>
              <p className="text-xs text-[#6D716B]">{c.count} Outfits</p>
            </div>
            <i className="ri-price-tag-3-line text-xl text-[#B18B35]" />
          </div>
        ))}
      </div>
    </div>
  );
}

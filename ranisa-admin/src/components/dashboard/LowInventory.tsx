import Image from "next/image";
import Link from "next/link";

const ALERTS = [
  {
    id: "OUT-005",
    name: "Embroidered Lehenga (RL-102)",
    note: "Only 1 available",
    image: "/images/outfits/emerald-velvet-lehenga.jpg",
    icon: "ri-error-warning-fill",
    badgeClass: "text-[#D49A22] bg-[#FBF3DF]",
  },
  {
    id: "OUT-003",
    name: "Purple Designer Saree (DS-078)",
    note: "Requires maintenance",
    image: "/images/outfits/royal-plum-saree.jpg",
    icon: "ri-tools-fill",
    badgeClass: "text-[#D94B4B] bg-[#FDECEC]",
  },
];

export function LowInventory() {
  return (
    <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg font-semibold text-[#064442]">
          Low Inventory / Attention
        </h2>
        <Link
          href="/outfits"
          className="text-xs font-semibold text-[#B18B35] hover:text-[#064442]"
        >
          View All →
        </Link>
      </div>

      <div className="space-y-3">
        {ALERTS.map((item) => (
          <Link
            key={item.id}
            href={`/outfits/${item.id}`}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] hover:border-[#B18B35] transition-colors"
          >
            <div className="relative h-14 w-12 rounded-lg overflow-hidden shrink-0 bg-[#F5EFE0]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#172D2B] truncate">
                {item.name}
              </p>
              <span
                className={`mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.badgeClass}`}
              >
                <i className={item.icon} />
                {item.note}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

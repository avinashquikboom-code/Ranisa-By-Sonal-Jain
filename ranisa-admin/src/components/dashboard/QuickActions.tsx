import Link from "next/link";

const ACTIONS = [
  {
    label: "Add New Outfit",
    href: "/outfits/new",
    icon: "ri-t-shirt-2-line",
  },
  {
    label: "Create Booking",
    href: "/bookings/new",
    icon: "ri-calendar-event-line",
  },
  {
    label: "Add Customer",
    href: "/customers/new",
    icon: "ri-user-add-line",
  },
  {
    label: "Create Offer",
    href: "/promotions",
    icon: "ri-price-tag-3-line",
  },
];

export function QuickActions() {
  return (
    <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <h2 className="font-display text-lg font-semibold text-[#064442] mb-4">
        Quick Actions
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {ACTIONS.map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] hover:border-[#B18B35] hover:bg-[#F3EAD3]/60 transition-all text-center group"
          >
            <i
              className={`${a.icon} text-2xl text-[#B18B35] group-hover:scale-110 transition-transform`}
            />
            <span className="text-xs font-semibold text-[#172D2B]">
              {a.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";

export function MostRentedOutfit() {
  return (
    <Link
      href="/outfits/OUT-001"
      className="group bg-white rounded-2xl border border-[#E7DFCF] p-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(6,68,66,0.03)] hover:border-[#B18B35] transition-colors"
    >
      <div className="relative h-24 w-20 rounded-xl overflow-hidden bg-[#F5EFE0] border border-[#E7DFCF] shrink-0">
        <Image
          src="/images/outfits/royal-bridal-lehenga.jpg"
          alt="Royal Bridal Lehenga"
          fill
          sizes="80px"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="min-w-0">
        <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#B18B35]">
          <i className="ri-vip-crown-2-fill" />
          Most Rented Outfit
        </p>
        <h3 className="font-display text-lg font-semibold text-[#064442] truncate mt-0.5">
          Royal Bridal Lehenga
        </h3>
        <p className="text-xs font-medium text-[#6D716B] mt-1">
          <strong className="text-[#172D2B]">28</strong> Rentals this season
        </p>
      </div>
    </Link>
  );
}

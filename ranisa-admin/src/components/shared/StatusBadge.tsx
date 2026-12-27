import { cn } from "@/lib/utils";
import type { BookingStatus, OutfitStatus } from "@/types/admin.types";

const bookingStyles: Record<BookingStatus, string> = {
  Confirmed: "bg-[#E8F6EE] text-[#159447] border-[#159447]/20",
  "Picked Up": "bg-[#EAF3FD] text-[#2264B5] border-[#2264B5]/20",
  "In Use": "bg-[#FBF3DF] text-[#9E771E] border-[#B18B35]/30",
  Completed: "bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]",
  Returned: "bg-[#E6F2F1] text-[#064442] border-[#064442]/20",
  Cancelled: "bg-[#FDECEC] text-[#D94B4B] border-[#D94B4B]/20",
};

const outfitStyles: Record<OutfitStatus, string> = {
  Available: "bg-[#E8F6EE] text-[#159447] border-[#159447]/20",
  Rented: "bg-[#FBF3DF] text-[#9E771E] border-[#B18B35]/30",
  Maintenance: "bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]",
  "Not Available": "bg-[#FDECEC] text-[#D94B4B] border-[#D94B4B]/20",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap",
        bookingStyles[status]
      )}
    >
      {status}
    </span>
  );
}

export function OutfitStatusBadge({ status }: { status: OutfitStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap",
        outfitStyles[status]
      )}
    >
      {status}
    </span>
  );
}

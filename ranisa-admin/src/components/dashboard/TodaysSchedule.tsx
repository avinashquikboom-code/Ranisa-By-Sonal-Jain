import Link from "next/link";

export function TodaysSchedule() {
  return (
    <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 shadow-[0_2px_10px_rgba(6,68,66,0.03)]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg font-semibold text-[#064442]">
          Today&apos;s Schedule
        </h2>
        <Link
          href="/availability"
          className="text-xs font-semibold text-[#B18B35] hover:text-[#064442]"
        >
          View Calendar →
        </Link>
      </div>

      <div className="space-y-2.5">
        <Link
          href="/bookings?status=Confirmed"
          className="flex items-center justify-between p-3.5 rounded-xl bg-[#E8F6EE]/70 border border-[#159447]/20 hover:border-[#159447]/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-lg bg-[#159447] text-white flex items-center justify-center">
              <i className="ri-store-2-line text-lg" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#172D2B]">
                Pickups Today
              </p>
              <p className="text-[11px] text-[#6D716B]">Scheduled at store</p>
            </div>
          </div>
          <span className="text-xl font-bold text-[#159447]">14</span>
        </Link>

        <Link
          href="/bookings?status=Picked%20Up"
          className="flex items-center justify-between p-3.5 rounded-xl bg-[#FBF3DF]/80 border border-[#B18B35]/30 hover:border-[#B18B35] transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-lg bg-[#B18B35] text-white flex items-center justify-center">
              <i className="ri-arrow-go-back-line text-lg" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#172D2B]">
                Returns Today
              </p>
              <p className="text-[11px] text-[#6D716B]">Due for inspection</p>
            </div>
          </div>
          <span className="text-xl font-bold text-[#9E771E]">17</span>
        </Link>
      </div>
    </div>
  );
}

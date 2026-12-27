"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSidebarStore } from "@/store/sidebar.store";
import { useAdminStore } from "@/store/admin.store";
import { formatINR } from "@/lib/utils";

export function Header() {
  const setMobileOpen = useSidebarStore((s) => s.setMobileOpen);
  const bookings = useAdminStore((s) => s.bookings);
  const outfits = useAdminStore((s) => s.outfits);
  const notifications = useAdminStore((s) => s.notifications);
  const markAllRead = useAdminStore((s) => s.markAllRead);

  const [query, setQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const bHits = bookings
      .filter(
        (b) =>
          b.id.toLowerCase().includes(q) ||
          b.customer.toLowerCase().includes(q) ||
          b.phone.toLowerCase().includes(q) ||
          b.outfit.toLowerCase().includes(q) ||
          b.sku.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((b) => ({
        key: b.id,
        title: `${b.id} • ${b.customer}`,
        sub: `${b.outfit} • ${formatINR(b.amount)}`,
        href: `/bookings/${b.id}`,
        icon: "ri-calendar-check-line",
      }));
    const oHits = outfits
      .filter(
        (o) =>
          o.name.toLowerCase().includes(q) || o.sku.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((o) => ({
        key: o.id,
        title: `${o.name} (${o.sku})`,
        sub: `${o.category} • ${formatINR(o.price3Days)} / 3d`,
        href: `/outfits/${o.id}`,
        icon: "ri-t-shirt-2-line",
      }));
    return [...bHits, ...oHits];
  }, [query, bookings, outfits]);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#E7DFCF] px-3.5 sm:px-6 lg:px-8 py-3 lg:py-0 lg:h-[74px] flex flex-col justify-center gap-2.5">
      <div className="flex items-center justify-between gap-3 w-full min-w-0">
      {/* Left: Mobile toggle + Welcome */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="lg:hidden h-10 w-10 rounded-xl border border-[#E7DFCF] flex items-center justify-center text-[#064442] shrink-0 cursor-pointer"
        >
          <i className="ri-menu-line text-xl" />
        </button>

        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-[#172D2B] truncate inline-flex items-center gap-2">
            <i className="ri-vip-crown-2-line text-[#B18B35] text-lg shrink-0" aria-hidden="true" />
            <span>Welcome, Admin</span>
          </h1>
          <p className="hidden sm:block text-xs text-[#6D716B] truncate">
            Here&apos;s what&apos;s happening at Ranisa today.
          </p>
        </div>
      </div>

      {/* Center: Global Search */}
      <div className="hidden md:block relative flex-1 max-w-md mx-4">
        <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6D716B] text-base" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by Booking ID, Customer, Outfit..."
          className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] text-sm text-[#172D2B] placeholder:text-[#6D716B] focus:outline-none focus:border-[#B18B35]"
        />
        {query.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-12 bg-white rounded-2xl border border-[#E7DFCF] shadow-xl p-2 z-50">
            {searchResults.length === 0 ? (
              <p className="text-xs text-[#6D716B] p-3 text-center">
                No matching bookings or outfits found.
              </p>
            ) : (
              searchResults.map((res) => (
                <Link
                  key={res.key}
                  href={res.href}
                  onClick={() => setQuery("")}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#FBF8F0] transition-colors"
                >
                  <i className={`${res.icon} text-[#B18B35] text-lg`} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#172D2B] truncate">
                      {res.title}
                    </p>
                    <p className="text-[11px] text-[#6D716B] truncate">
                      {res.sub}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>

      {/* Right: Notification + Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((v) => !v);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            className="relative h-10 w-10 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] flex items-center justify-center text-[#064442] hover:border-[#B18B35] cursor-pointer"
          >
            <i className="ri-notification-3-line text-lg" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#D94B4B]" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-12 w-72 sm:w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-[#E7DFCF] shadow-xl p-3 z-50">
              <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-[#E7DFCF]">
                <span className="text-xs font-bold text-[#064442]">
                  Notifications ({unreadCount})
                </span>
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-[11px] text-[#B18B35] font-medium hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>
              <div className="space-y-1.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-2.5 rounded-xl text-xs ${
                      n.read ? "bg-white" : "bg-[#FBF8F0]"
                    }`}
                  >
                    <p className="font-medium text-[#172D2B]">{n.title}</p>
                    <p className="text-[10px] text-[#6D716B] mt-0.5">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-xl hover:bg-[#FBF8F0] transition-colors cursor-pointer"
          >
            <span className="h-9 w-9 rounded-full bg-[#064442] text-[#D4B86A] font-display font-semibold flex items-center justify-center text-sm shrink-0">
              SJ
            </span>
            <span className="hidden sm:block text-left leading-tight">
              <span className="block text-xs font-bold text-[#172D2B]">
                Admin
              </span>
              <span className="block text-[10px] text-[#6D716B]">
                Super Admin
              </span>
            </span>
            <i className="ri-arrow-down-s-line text-[#6D716B] hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl border border-[#E7DFCF] shadow-xl p-2 z-50 text-xs">
              <Link
                href="/settings/general"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FBF8F0] text-[#172D2B]"
              >
                <i className="ri-settings-3-line text-[#B18B35]" />
                Account Settings
              </Link>
              <Link
                href="/login"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FDECEC] text-[#D94B4B]"
              >
                <i className="ri-logout-box-r-line" />
                Sign Out
              </Link>
            </div>
          )}
        </div>
      </div>
      </div>

      {/* Mobile Search Row (<768px) */}
      <div className="md:hidden relative w-full">
        <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6D716B] text-sm" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Booking ID, Customer, Outfit..."
          className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#FBF8F0] border border-[#E7DFCF] text-xs text-[#172D2B] placeholder:text-[#6D716B] focus:outline-none focus:border-[#B18B35]"
        />
        {query.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-11 bg-white rounded-2xl border border-[#E7DFCF] shadow-xl p-2 z-50">
            {searchResults.length === 0 ? (
              <p className="text-xs text-[#6D716B] p-2.5 text-center">
                No matching results.
              </p>
            ) : (
              searchResults.map((res) => (
                <Link
                  key={res.key}
                  href={res.href}
                  onClick={() => setQuery("")}
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-[#FBF8F0]"
                >
                  <i className={`${res.icon} text-[#B18B35] text-base`} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#172D2B] truncate">
                      {res.title}
                    </p>
                    <p className="text-[11px] text-[#6D716B] truncate">
                      {res.sub}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </header>
  );
}

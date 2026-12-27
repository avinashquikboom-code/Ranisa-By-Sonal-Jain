"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ADMIN_NAV } from "@/config/navigation";
import { useSidebarStore } from "@/store/sidebar.store";
import { cn } from "@/lib/utils";

export function Sidebar({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const collapsed = useSidebarStore((s) => s.collapsed) && !isMobile;
  const toggleCollapse = useSidebarStore((s) => s.toggleCollapse);
  const setMobileOpen = useSidebarStore((s) => s.setMobileOpen);

  const [openMenu, setOpenMenu] = useState<string | null>("bookings");

  const isActivePath = (href: string) => {
    const clean = href.split("?")[0];
    if (clean === "/dashboard") return pathname === "/dashboard";
    return pathname === clean || pathname.startsWith(`${clean}/`);
  };

  return (
    <aside
      className={cn(
        "relative flex flex-col bg-[#064442] text-white h-full border-r border-[#B18B35]/20 transition-all duration-300 select-none overflow-hidden",
        collapsed ? "w-[78px]" : "w-[255px]"
      )}
    >
      {/* Subtle decorative gold motif at bottom */}
      <svg
        viewBox="0 0 200 180"
        fill="none"
        className="pointer-events-none absolute -bottom-10 -left-8 w-48 h-48 text-[#B18B35]/10"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1" />
        {Array.from({ length: 10 }).map((_, i) => (
          <ellipse
            key={i}
            cx="100"
            cy="42"
            rx="12"
            ry="28"
            stroke="currentColor"
            strokeWidth="1"
            transform={`rotate(${i * 36} 100 100)`}
          />
        ))}
      </svg>

      {/* Brand Header */}
      <div className="relative px-4 pt-5 pb-4 border-b border-white/10">
        <div className="flex items-center justify-center">
          <Link
            href="/dashboard"
            onClick={() => isMobile && setMobileOpen(false)}
            className="flex flex-col items-center flex-1 min-w-0"
          >
            {collapsed ? (
              <span className="h-10 w-10 rounded-xl bg-[#FBF8F0] flex items-center justify-center font-display font-bold text-[#064442] text-lg border border-[#B18B35]/40">
                R
              </span>
            ) : (
              <>
                <div className="bg-[#FBF8F0] rounded-xl px-3 py-1.5 w-full flex items-center justify-center border border-[#B18B35]/40">
                  <Image
                    src="/images/branding/ranisa-logo.png"
                    alt="RANISA BY SONAL JAIN"
                    width={2000}
                    height={666}
                    priority
                    className="h-10 w-auto object-contain"
                  />
                </div>
                <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#B18B35]/20 border border-[#D4B86A]/50 text-[#D4B86A] text-[10px] font-semibold uppercase tracking-[0.16em]">
                  <i className="ri-vip-crown-2-line text-[11px]" />
                  Admin Panel
                </span>
              </>
            )}
          </Link>
        </div>
      </div>

      {/* Menu */}
      <nav
        aria-label="Admin navigation"
        className="relative flex-1 overflow-y-auto no-scrollbar px-3 py-4 space-y-1"
      >
        {ADMIN_NAV.map((item) => {
          const active = isActivePath(item.href);
          const hasChildren = Boolean(item.children?.length);
          const expanded = openMenu === item.id && !collapsed;

          return (
            <div key={item.id}>
              {hasChildren && !collapsed ? (
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(expanded ? null : item.id)
                  }
                  className={cn(
                    "w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all cursor-pointer",
                    active
                      ? "bg-[#FBF8F0] text-[#064442] shadow-xs"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <i
                      className={cn(
                        item.icon,
                        "text-[18px] shrink-0",
                        active ? "text-[#B18B35]" : "text-[#D4B86A]/90"
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    {item.badge && (
                      <span
                        className={cn(
                          "px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none",
                          active
                            ? "bg-[#064442] text-white"
                            : "bg-[#B18B35] text-white"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                    <i
                      className={cn(
                        "ri-arrow-down-s-line text-base transition-transform duration-200",
                        expanded && "rotate-180"
                      )}
                    />
                  </span>
                </button>
              ) : (
                <Link
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  onClick={() => isMobile && setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-[#FBF8F0] text-[#064442] shadow-xs"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <i
                    className={cn(
                      item.icon,
                      "text-[18px] shrink-0",
                      active ? "text-[#B18B35]" : "text-[#D4B86A]/90"
                    )}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              )}

              {/* Submenu */}
              {hasChildren && expanded && (
                <div className="mt-1 ml-5 pl-3 border-l border-[#D4B86A]/25 space-y-0.5">
                  {item.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => isMobile && setMobileOpen(false)}
                      className={cn(
                        "block px-2.5 py-1.5 rounded-lg text-[12.5px] transition-colors",
                        pathname === child.href
                          ? "text-[#D4B86A] font-semibold bg-white/5"
                          : "text-white/75 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer + Bottom Collapse/Expand Toggle */}
      <div
        className={cn(
          "relative px-3.5 py-3 border-t border-white/10 flex items-center gap-2",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <div className="min-w-0 text-[11px] text-white/60">
            <p className="font-medium text-[#D4B86A] truncate">
              Ranisa Boutique • Vadodara
            </p>
            <p className="text-[10px] truncate">Rental Management System</p>
          </div>
        )}

        {!isMobile && (
          <button
            type="button"
            onClick={toggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="h-8 w-8 shrink-0 rounded-full bg-[#0C5753] border border-[#D4B86A]/50 text-[#D4B86A] flex items-center justify-center hover:bg-[#B18B35] hover:text-white transition-colors cursor-pointer"
          >
            <i
              className={cn(
                "text-base",
                collapsed ? "ri-arrow-right-s-line" : "ri-arrow-left-s-line"
              )}
            />
          </button>
        )}
      </div>
    </aside>
  );
}

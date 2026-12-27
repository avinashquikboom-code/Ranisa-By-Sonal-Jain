"use client";

import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";

const ROLES = [
  { name: "Super Admin", desc: "Full system & permission control", users: 1 },
  { name: "Admin", desc: "Manage operations, outfits, and staff", users: 2 },
  { name: "Manager", desc: "Oversee bookings, pickups, and returns", users: 2 },
  { name: "Booking Staff", desc: "Create and update rental bookings", users: 3 },
  { name: "Inventory Staff", desc: "Manage outfits, SKUs, and maintenance", users: 2 },
  { name: "Finance Staff", desc: "Track payments, deposits, and refunds", users: 1 },
];

const MATRIX = [
  { module: "Dashboard", sa: true, ad: true, mg: true, bk: true, inv: true, fn: true },
  { module: "Bookings", sa: true, ad: true, mg: true, bk: true, inv: false, fn: false },
  { module: "Customers", sa: true, ad: true, mg: true, bk: true, inv: false, fn: false },
  { module: "Inventory", sa: true, ad: true, mg: true, bk: false, inv: true, fn: false },
  { module: "Payments", sa: true, ad: true, mg: false, bk: false, inv: false, fn: true },
  { module: "Reports", sa: true, ad: true, mg: true, bk: false, inv: false, fn: true },
  { module: "Settings", sa: true, ad: false, mg: false, bk: false, inv: false, fn: false },
];

export default function UsersSettingsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Staff & Roles (RBAC)"
        subtitle="Manage team access roles and module-level permissions."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ROLES.map((r) => (
          <div
            key={r.name}
            className="bg-white rounded-2xl border border-[#E8E3D5] p-5 flex flex-col justify-between shadow-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#064442]">
                  {r.name}
                </h3>
                <p className="text-xs text-[#77766F] mt-1">{r.desc}</p>
              </div>
              <i className="ri-shield-user-line text-xl text-[#B18B35]" />
            </div>
            <p className="mt-4 pt-3 border-t border-[#EFEAE0] text-[11px] font-semibold text-[#064442]">
              {r.users} active member{r.users > 1 ? "s" : ""}
            </p>
          </div>
        ))}
      </div>

      <FormCard title="Permission Matrix" icon="ri-lock-2-line">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px] text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#FBF8F0] border-b border-[#E8E3D5] text-[#6D716B]">
                <th className="py-2.5 px-3 font-semibold">Module</th>
                {["Super Admin", "Admin", "Manager", "Booking", "Inventory", "Finance"].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-center font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0]">
              {MATRIX.map((row) => (
                <tr key={row.module}>
                  <td className="py-2.5 px-3 font-semibold text-[#172D2B]">
                    {row.module}
                  </td>
                  {[row.sa, row.ad, row.mg, row.bk, row.inv, row.fn].map((ok, i) => (
                    <td key={i} className="py-2.5 px-3 text-center">
                      {ok ? (
                        <i className="ri-checkbox-circle-fill text-[#159447] text-lg" />
                      ) : (
                        <i className="ri-indeterminate-circle-line text-[#CBD5E1] text-lg" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FormCard>
    </div>
  );
}

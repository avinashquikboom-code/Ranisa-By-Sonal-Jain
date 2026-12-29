"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useAdminStore } from "@/store/admin.store";
import {
  PURPOSE_OF_VISIT_OPTIONS,
  type CustomerRecord,
  type PurposeOfVisit,
} from "@/types/admin.types";
import { PageHeader } from "@/components/common/PageHeader";
import { adminInputClass } from "@/components/common/FormField";
import { CustomerQrModal } from "@/components/customers/CustomerQrModal";

export default function CustomersPage() {
  const customers = useAdminStore((s) => s.customers);
  const updateCustomer = useAdminStore((s) => s.updateCustomer);

  const [search, setSearch] = useState("");
  const [purposeFilter, setPurposeFilter] = useState<string>("All");
  const [dateFilter, setDateFilter] = useState<string>("");
  const [qrOpen, setQrOpen] = useState(false);

  const [viewing, setViewing] = useState<CustomerRecord | null>(null);
  const [editing, setEditing] = useState<CustomerRecord | null>(null);

  // Edit drawer local form state
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editDob, setEditDob] = useState("");
  const [editPurpose, setEditPurpose] = useState<PurposeOfVisit>(
    "Bridal Outfit Consultation"
  );
  const [editCustomPurpose, setEditCustomPurpose] = useState("");

  const openEditDrawer = (c: CustomerRecord) => {
    setViewing(null);
    setEditing(c);
    setEditName(c.name);
    setEditPhone(c.phone);
    setEditEmail(c.email);
    setEditDob(c.dob || "");
    setEditPurpose(c.purposeOfVisit || "General Store Visit");
    setEditCustomPurpose(c.customPurpose || "");
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateCustomer(editing.id, {
      name: editName.trim(),
      phone: editPhone.trim(),
      email: editEmail.trim(),
      dob: editDob,
      purposeOfVisit: editPurpose,
      customPurpose:
        editPurpose === "Other" ? editCustomPurpose.trim() : undefined,
    });
    setEditing(null);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const okSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q);
      const okPurpose =
        purposeFilter === "All" || c.purposeOfVisit === purposeFilter;
      const okDate = !dateFilter || c.registrationDate === dateFilter;
      return okSearch && okPurpose && okDate;
    });
  }, [customers, search, purposeFilter, dateFilter]);

  const qrCount = customers.filter((c) => c.source === "QR").length;
  const bridalCount = customers.filter(
    (c) =>
      c.purposeOfVisit === "Bridal Outfit Consultation" ||
      c.purposeOfVisit === "Wedding Outfit Trial"
  ).length;

  const displayPurpose = (c: CustomerRecord) =>
    c.purposeOfVisit === "Other" && c.customPurpose
      ? `Other: ${c.customPurpose}`
      : c.purposeOfVisit || "—";

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="All Customers"
        subtitle="Registered boutique visitors from manual entry and QR self-registration."
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="h-10 px-4 rounded-xl bg-[#B18B35] text-white text-xs sm:text-sm font-semibold hover:bg-[#9c782a] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <i className="ri-qr-code-line text-base" />
              Registration QR
            </button>
            <Link
              href="/customers/new"
              className="h-10 px-5 rounded-xl bg-[#064442] text-white text-xs sm:text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center gap-1.5"
            >
              <i className="ri-user-add-line" />
              Add Customer
            </Link>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#77766F]">Total Customers</p>
            <p className="text-2xl font-bold text-[#064442] mt-1">
              {customers.length}
            </p>
          </div>
          <span className="h-10 w-10 rounded-xl bg-[#064442]/10 text-[#064442] flex items-center justify-center">
            <i className="ri-group-line text-xl" />
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#77766F]">QR Registrations</p>
            <p className="text-2xl font-bold text-[#B18B35] mt-1">{qrCount}</p>
          </div>
          <span className="h-10 w-10 rounded-xl bg-[#FBF3DF] text-[#B18B35] flex items-center justify-center">
            <i className="ri-qr-scan-2-line text-xl" />
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#77766F]">
              Bridal &amp; Wedding Visits
            </p>
            <p className="text-2xl font-bold text-[#159447] mt-1">
              {bridalCount}
            </p>
          </div>
          <span className="h-10 w-10 rounded-xl bg-[#E8F6EE] text-[#159447] flex items-center justify-center">
            <i className="ri-vip-crown-2-line text-xl" />
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 relative">
          <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6D716B]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, mobile or email..."
            className={`${adminInputClass} pl-10 h-10`}
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={purposeFilter}
            onChange={(e) => setPurposeFilter(e.target.value)}
            aria-label="Filter by purpose of visit"
            className={`${adminInputClass} h-10`}
          >
            <option value="All">All Purposes of Visit</option>
            {PURPOSE_OF_VISIT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3 flex items-center gap-2">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by registration date"
            className={`${adminInputClass} h-10`}
          />
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter("")}
              className="h-10 px-3 rounded-xl border border-[#E8E3D5] text-xs font-semibold text-[#6D716B] hover:text-[#064442] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Desktop / Tablet Table */}
      <div className="hidden md:block bg-white rounded-2xl border border-[#E8E3D5] shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#77766F]">
            No customers match the current search or filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="bg-[#FBF8F0] border-b border-[#E8E3D5] text-[11px] font-semibold uppercase tracking-wider text-[#6D716B]">
                  <th className="py-3 px-4">Customer ID</th>
                  <th className="py-3 px-4">Customer Name</th>
                  <th className="py-3 px-4">Mobile Number</th>
                  <th className="py-3 px-4">Email Address</th>
                  <th className="py-3 px-4">Date of Birth</th>
                  <th className="py-3 px-4">Purpose of Visit</th>
                  <th className="py-3 px-4">Registration Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] text-sm">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-[#FBF8F0]/60 transition-colors">
                    <td className="py-3.5 px-4 text-xs font-semibold text-[#064442] whitespace-nowrap">
                      {c.id}
                      {c.source === "QR" && (
                        <span className="ml-1.5 px-1.5 py-0.5 rounded bg-[#FBF3DF] text-[#B18B35] text-[9px] font-bold uppercase">
                          QR
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#172D2B] whitespace-nowrap">
                      {c.name}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#172D2B] whitespace-nowrap">
                      {c.phone}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#6D716B]">
                      {c.email}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#6D716B] whitespace-nowrap">
                      {c.dob || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <span className="inline-flex px-2.5 py-1 rounded-full bg-[#FBF8F0] border border-[#E8E3D5] text-[#064442] font-medium whitespace-nowrap">
                        {displayPurpose(c)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#6D716B] whitespace-nowrap">
                      {c.registrationDate || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1">
                      <button
                        type="button"
                        onClick={() => setViewing(c)}
                        title="View customer"
                        className="inline-flex h-8 w-8 rounded-lg items-center justify-center text-[#064442] hover:bg-[#F3EAD3] cursor-pointer"
                      >
                        <i className="ri-eye-line" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditDrawer(c)}
                        title="Edit customer"
                        className="inline-flex h-8 w-8 rounded-lg items-center justify-center text-[#B18B35] hover:bg-[#FBF3DF] cursor-pointer"
                      >
                        <i className="ri-edit-line" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Mobile Compact Cards */}
      <div className="md:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8E3D5] p-8 text-center text-sm text-[#77766F]">
            No customers found.
          </div>
        ) : (
          filtered.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-2xl border border-[#E8E3D5] p-4 space-y-2.5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold text-[#B18B35]">
                    {c.id} {c.source === "QR" ? "• QR" : ""}
                  </p>
                  <p className="text-sm font-bold text-[#064442]">{c.name}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setViewing(c)}
                    className="h-8 w-8 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5] text-[#064442] flex items-center justify-center"
                  >
                    <i className="ri-eye-line" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditDrawer(c)}
                    className="h-8 w-8 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5] text-[#B18B35] flex items-center justify-center"
                  >
                    <i className="ri-edit-line" />
                  </button>
                </div>
              </div>
              <div className="text-xs text-[#6D716B] space-y-1">
                <p>
                  <i className="ri-phone-line text-[#B18B35] mr-1.5" />
                  {c.phone}
                </p>
                <p className="break-all">
                  <i className="ri-mail-line text-[#B18B35] mr-1.5" />
                  {c.email}
                </p>
                <p>
                  <i className="ri-cake-2-line text-[#B18B35] mr-1.5" />
                  DOB: {c.dob || "—"}
                </p>
              </div>
              <div className="pt-2 border-t border-[#EFEAE0] flex items-center justify-between gap-2 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FBF8F0] border border-[#E8E3D5] text-[#064442] font-medium truncate">
                  {displayPurpose(c)}
                </span>
                <span className="text-[#6D716B] shrink-0">
                  {c.registrationDate || "—"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View Customer Details Drawer */}
      <AnimatePresence>
        {viewing && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewing(null)}
              className="fixed inset-0 bg-[#064442]/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative z-10 w-full max-w-md bg-[#FBF8F0] h-full shadow-2xl flex flex-col"
            >
              <div className="bg-[#064442] text-white px-6 py-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#D4B86A] font-semibold">
                    Customer Details
                  </p>
                  <h2 className="text-lg font-bold mt-0.5">{viewing.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setViewing(null)}
                  className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <i className="ri-close-line text-xl" />
                </button>
              </div>

              <div className="p-6 flex-1 overflow-y-auto space-y-3 text-sm">
                {[
                  { label: "Customer ID", value: viewing.id, icon: "ri-fingerprint-line" },
                  { label: "Customer Name", value: viewing.name, icon: "ri-user-3-line" },
                  { label: "Mobile Number", value: viewing.phone, icon: "ri-phone-line" },
                  { label: "Email Address", value: viewing.email, icon: "ri-mail-line" },
                  { label: "Date of Birth", value: viewing.dob || "—", icon: "ri-calendar-event-line" },
                  { label: "Purpose of Visit", value: displayPurpose(viewing), icon: "ri-compass-3-line" },
                  { label: "Registration Date", value: viewing.registrationDate || "—", icon: "ri-time-line" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="bg-white rounded-xl border border-[#E8E3D5] p-3.5 flex items-start gap-3"
                  >
                    <i className={`${row.icon} text-lg text-[#B18B35] mt-0.5`} />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#77766F] font-medium">
                        {row.label}
                      </p>
                      <p className="font-semibold text-[#172D2B] break-all mt-0.5">
                        {row.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 bg-white border-t border-[#E8E3D5] flex gap-2.5">
                <button
                  type="button"
                  onClick={() => openEditDrawer(viewing)}
                  className="flex-1 h-10 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
                >
                  Edit Customer
                </button>
                <button
                  type="button"
                  onClick={() => setViewing(null)}
                  className="h-10 px-5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm font-semibold text-[#172D2B] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Customer Drawer */}
      <AnimatePresence>
        {editing && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditing(null)}
              className="fixed inset-0 bg-[#064442]/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative z-10 w-full max-w-md bg-[#FBF8F0] h-full shadow-2xl flex flex-col"
            >
              <div className="bg-[#064442] text-white px-6 py-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#D4B86A] font-semibold">
                    Edit Customer • {editing.id}
                  </p>
                  <h2 className="text-lg font-bold mt-0.5">Update Details</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <i className="ri-close-line text-xl" />
                </button>
              </div>

              <form
                onSubmit={handleSaveEdit}
                className="flex-1 flex flex-col min-h-0"
              >
                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Customer Name *
                    </label>
                    <input
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      required
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Date of Birth *
                    </label>
                    <input
                      required
                      type="date"
                      value={editDob}
                      onChange={(e) => setEditDob(e.target.value)}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Purpose of Visit *
                    </label>
                    <select
                      value={editPurpose}
                      onChange={(e) =>
                        setEditPurpose(e.target.value as PurposeOfVisit)
                      }
                      className={adminInputClass}
                    >
                      {PURPOSE_OF_VISIT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  {editPurpose === "Other" && (
                    <div>
                      <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                        Specify Purpose *
                      </label>
                      <input
                        required
                        value={editCustomPurpose}
                        onChange={(e) => setEditCustomPurpose(e.target.value)}
                        className={adminInputClass}
                      />
                    </div>
                  )}
                </div>

                <div className="p-5 bg-white border-t border-[#E8E3D5] flex gap-2.5">
                  <button
                    type="submit"
                    className="flex-1 h-10 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] cursor-pointer"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="h-10 px-5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm font-semibold text-[#172D2B] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CustomerQrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}

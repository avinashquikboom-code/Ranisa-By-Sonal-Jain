"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import { AnimatePresence, motion } from "framer-motion";
import {
  useQrFormsStore,
  type QrFormField,
  type QrRegistrationForm,
} from "@/store/qrForms.store";
import { PageHeader } from "@/components/common/PageHeader";
import { FormCard } from "@/components/common/FormCard";
import { QrFormBuilderDrawer } from "@/components/customers/QrFormBuilderDrawer";
import { QrPreviewModal } from "@/components/customers/QrPreviewModal";

export default function QrRegistrationManagementPage() {
  const forms = useQrFormsStore((s) => s.forms);
  const submissions = useQrFormsStore((s) => s.submissions);
  const createForm = useQrFormsStore((s) => s.createForm);
  const updateForm = useQrFormsStore((s) => s.updateForm);
  const regenerateQr = useQrFormsStore((s) => s.regenerateQr);
  const toggleFormActive = useQrFormsStore((s) => s.toggleFormActive);
  const deleteForm = useQrFormsStore((s) => s.deleteForm);

  const [origin, setOrigin] = useState("https://ranisa-admin.local");
  const [builderOpen, setBuilderOpen] = useState(false);
  const [editingForm, setEditingForm] = useState<QrRegistrationForm | null>(null);
  const [previewForm, setPreviewForm] = useState<QrRegistrationForm | null>(null);
  const [submissionsForm, setSubmissionsForm] = useState<QrRegistrationForm | null>(null);
  const [deletingForm, setDeletingForm] = useState<QrRegistrationForm | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");

  // Hidden refs map for direct Download / Print from table rows
  const qrCanvasRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const submissionCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const sub of submissions) {
      map[sub.formId] = (map[sub.formId] ?? 0) + 1;
    }
    return map;
  }, [submissions]);

  const activeCount = useMemo(
    () => forms.filter((f) => f.active).length,
    [forms]
  );

  const filteredForms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return forms.filter((f) => {
      if (statusFilter === "active" && !f.active) return false;
      if (statusFilter === "inactive" && f.active) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.qrRef.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
      );
    });
  }, [forms, search, statusFilter]);

  const formSubmissions = useMemo(() => {
    if (!submissionsForm) return [];
    return submissions.filter((s) => s.formId === submissionsForm.id);
  }, [submissions, submissionsForm]);

  const getRelativeUrl = (form: QrRegistrationForm) =>
    `/register-customer?form=${form.id}&ref=${form.qrRef}&t=${form.token}`;

  const getFullUrl = (form: QrRegistrationForm) =>
    `${origin}${getRelativeUrl(form)}`;

  const handleCopy = async (form: QrRegistrationForm) => {
    try {
      await navigator.clipboard.writeText(getFullUrl(form));
      setCopiedId(form.id);
      setTimeout(() => setCopiedId((prev) => (prev === form.id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownload = (form: QrRegistrationForm) => {
    const canvas = qrCanvasRefs.current[form.id]?.querySelector("canvas");
    if (!canvas) {
      setPreviewForm(form);
      return;
    }
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `ranisa-${form.qrRef.toLowerCase()}-${form.name.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.click();
  };

  const handlePrint = (form: QrRegistrationForm) => {
    const canvas = qrCanvasRefs.current[form.id]?.querySelector("canvas");
    if (!canvas) {
      setPreviewForm(form);
      return;
    }
    const dataUrl = canvas.toDataURL("image/png");
    const fullUrl = getFullUrl(form);
    const win = window.open("", "_blank", "width=620,height=760");
    if (!win) return;
    win.document.write(`<!DOCTYPE html>
<html>
<head>
<title>${form.name} (${form.qrRef}) — RANISA QR</title>
<style>
  body { font-family: Inter, system-ui, sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; background:#FBF8F0; color:#172D2B; }
  .card { background:#fff; border:2px solid #B18B35; border-radius:24px; padding:40px 36px; text-align:center; max-width:390px; }
  img.logo { height:54px; margin-bottom:14px; object-fit:contain; }
  .ref { display:inline-block; background:#FBF3DF; color:#B18B35; font-size:11px; font-weight:700; padding:4px 12px; border-radius:999px; margin-bottom:10px; letter-spacing:1px; }
  h1 { font-size:21px; color:#064442; margin:0 0 8px; }
  p { font-size:13px; color:#6D716B; margin:0 0 22px; line-height:1.5; }
  img.qr { width:240px; height:240px; display:block; margin:0 auto 16px; border:1px solid #E8E3D5; border-radius:14px; padding:10px; background:#fff; }
  .url { font-size:10px; color:#6D716B; word-break:break-all; }
</style>
</head>
<body>
  <div class="card">
    <img class="logo" src="${origin}/images/branding/ranisa-logo.png" alt="RANISA" />
    <div class="ref">${form.qrRef}</div>
    <h1>${form.name}</h1>
    <p>${form.description || "Scan this QR code to complete your boutique registration."}</p>
    <img class="qr" src="${dataUrl}" alt="QR Code" />
    <div class="url">${fullUrl}</div>
  </div>
</body>
</html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 250);
  };

  const handleOpenCreate = () => {
    setEditingForm(null);
    setBuilderOpen(true);
  };

  const handleOpenEdit = (form: QrRegistrationForm) => {
    setEditingForm(form);
    setBuilderOpen(true);
  };

  const handleSaveForm = (payload: {
    name: string;
    description: string;
    active: boolean;
    fields: QrFormField[];
  }) => {
    if (editingForm) {
      updateForm(editingForm.id, payload);
      setBuilderOpen(false);
      setEditingForm(null);
    } else {
      const created = createForm(payload);
      setBuilderOpen(false);
      setPreviewForm(created);
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingForm) return;
    deleteForm(deletingForm.id);
    if (previewForm?.id === deletingForm.id) setPreviewForm(null);
    if (submissionsForm?.id === deletingForm.id) setSubmissionsForm(null);
    setDeletingForm(null);
  };

  const formatDateTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <div className="w-full min-w-0 space-y-5">
      <PageHeader
        title="Customer QR Registration"
        subtitle="Create multiple independent registration forms and generate unique scannable QR codes for each boutique workflow."
        action={
          <button
            type="button"
            onClick={handleOpenCreate}
            className="h-10 px-5 rounded-xl bg-[#064442] text-white text-xs sm:text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center gap-2 cursor-pointer"
          >
            <i className="ri-qr-code-line text-[#D4B86A]" />
            Generate New QR
          </button>
        }
      />

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8E3D5] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#77766F] font-medium">
              Total Registration Forms
            </p>
            <p className="text-3xl font-bold text-[#064442] mt-1">
              {forms.length}
            </p>
          </div>
          <span className="h-11 w-11 rounded-xl bg-[#FBF3DF] text-[#B18B35] flex items-center justify-center shrink-0">
            <i className="ri-file-list-3-line text-xl" />
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E3D5] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#77766F] font-medium">
              Total Active QR Codes
            </p>
            <p className="text-3xl font-bold text-[#159447] mt-1">
              {activeCount}
            </p>
          </div>
          <span className="h-11 w-11 rounded-xl bg-[#E8F6EE] text-[#159447] flex items-center justify-center shrink-0">
            <i className="ri-qr-scan-2-line text-xl" />
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E3D5] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#77766F] font-medium">
              Total Customer Submissions
            </p>
            <p className="text-3xl font-bold text-[#B18B35] mt-1">
              {submissions.length}
            </p>
          </div>
          <span className="h-11 w-11 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-[#064442] flex items-center justify-center shrink-0">
            <i className="ri-user-received-2-line text-xl" />
          </span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77766F]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by form name, QR ID, or description..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white"
          />
        </div>
        <div className="flex items-center gap-2">
          {(["all", "active", "inactive"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`h-9 px-3.5 rounded-xl text-xs font-semibold capitalize border cursor-pointer transition-colors ${
                statusFilter === status
                  ? "bg-[#064442] text-white border-[#064442]"
                  : "bg-[#FBF8F0] text-[#6D716B] border-[#E8E3D5] hover:border-[#B18B35]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Hidden high-res QR canvases for direct download/print */}
      <div className="sr-only" aria-hidden="true">
        {forms.map((form) => (
          <div
            key={`canvas-${form.id}`}
            ref={(el) => {
              qrCanvasRefs.current[form.id] = el;
            }}
          >
            <QRCodeCanvas
              value={getFullUrl(form)}
              size={320}
              level="H"
              fgColor="#064442"
              bgColor="#FFFFFF"
              includeMargin
            />
          </div>
        ))}
      </div>

      {/* QR Registration Listing */}
      <div className="bg-white rounded-2xl border border-[#E8E3D5] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EFEAE0] flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#064442]">
              All QR Registration Forms ({filteredForms.length})
            </h2>
            <p className="text-xs text-[#77766F] mt-0.5">
              Each form generates an independent QR code and registration URL. UI-only local demo storage.
            </p>
          </div>
        </div>

        {filteredForms.length === 0 ? (
          <div className="px-6 py-12 text-center space-y-3">
            <span className="h-12 w-12 rounded-2xl bg-[#FBF8F0] border border-[#E8E3D5] text-[#B18B35] flex items-center justify-center mx-auto">
              <i className="ri-qr-code-line text-2xl" />
            </span>
            <p className="text-sm font-semibold text-[#064442]">
              No QR registration forms match your filter
            </p>
            <button
              type="button"
              onClick={handleOpenCreate}
              className="h-10 px-4 rounded-xl bg-[#064442] text-white text-xs font-semibold cursor-pointer"
            >
              Create New Registration Form
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FBF8F0] border-b border-[#E8E3D5] text-[11px] font-bold uppercase tracking-wider text-[#6D716B]">
                    <th className="py-3 px-4">QR</th>
                    <th className="py-3 px-4">Form Name</th>
                    <th className="py-3 px-4">QR Ref ID</th>
                    <th className="py-3 px-4">Registration URL</th>
                    <th className="py-3 px-4 text-center">Submissions</th>
                    <th className="py-3 px-4">Created</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-sm">
                  {filteredForms.map((form) => {
                    const count = submissionCounts[form.id] ?? 0;
                    const rel = getRelativeUrl(form);
                    return (
                      <tr
                        key={form.id}
                        className="hover:bg-[#FBF8F0]/60 transition-colors align-middle"
                      >
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => setPreviewForm(form)}
                            title="Click to enlarge QR code"
                            className="p-1.5 bg-white rounded-xl border border-[#E8E3D5] hover:border-[#B18B35] cursor-pointer transition-colors"
                          >
                            <QRCodeCanvas
                              value={getFullUrl(form)}
                              size={52}
                              level="M"
                              fgColor="#064442"
                              bgColor="#FFFFFF"
                            />
                          </button>
                        </td>
                        <td className="py-3 px-4 max-w-[240px]">
                          <p className="font-semibold text-[#064442] truncate">
                            {form.name}
                          </p>
                          <p className="text-xs text-[#6D716B] line-clamp-1 mt-0.5">
                            {form.description || `${form.fields.length} configured fields`}
                          </p>
                          <p className="text-[11px] text-[#B18B35] font-medium mt-0.5">
                            {form.fields.length} fields
                          </p>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FBF3DF] text-[#B18B35] text-xs font-bold tracking-wide">
                            {form.qrRef}
                          </span>
                        </td>
                        <td className="py-3 px-4 max-w-[220px]">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="text-xs text-[#6D716B] truncate"
                              title={getFullUrl(form)}
                            >
                              {rel}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(form)}
                              title="Copy registration URL"
                              className="shrink-0 h-7 px-2 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5] text-[10px] font-semibold text-[#064442] hover:border-[#B18B35] cursor-pointer"
                            >
                              {copiedId === form.id ? "Copied" : "Copy"}
                            </button>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setSubmissionsForm(form)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5] text-xs font-bold text-[#064442] hover:border-[#B18B35] cursor-pointer"
                          >
                            <i className="ri-user-line text-[#B18B35]" />
                            {count}
                          </button>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-xs text-[#6D716B]">
                          {form.createdAt}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleFormActive(form.id)}
                            title="Click to toggle status"
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                              form.active
                                ? "bg-[#E8F6EE] text-[#159447]"
                                : "bg-[#F3F4F6] text-[#6D716B]"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                form.active ? "bg-[#159447]" : "bg-[#9CA3AF]"
                              }`}
                            />
                            {form.active ? "Active" : "Inactive"}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setPreviewForm(form)}
                              title="View QR"
                              aria-label="View QR"
                              className="h-8 w-8 rounded-lg border border-[#E8E3D5] text-[#064442] hover:bg-[#FBF8F0] hover:border-[#B18B35] inline-flex items-center justify-center cursor-pointer"
                            >
                              <i className="ri-qr-code-line" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownload(form)}
                              title="Download QR"
                              aria-label="Download QR"
                              className="h-8 w-8 rounded-lg border border-[#E8E3D5] text-[#064442] hover:bg-[#FBF8F0] hover:border-[#B18B35] inline-flex items-center justify-center cursor-pointer"
                            >
                              <i className="ri-download-2-line" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handlePrint(form)}
                              title="Print QR"
                              aria-label="Print QR"
                              className="h-8 w-8 rounded-lg border border-[#E8E3D5] text-[#064442] hover:bg-[#FBF8F0] hover:border-[#B18B35] inline-flex items-center justify-center cursor-pointer"
                            >
                              <i className="ri-printer-line" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenEdit(form)}
                              title="Edit Form"
                              aria-label="Edit Form"
                              className="h-8 w-8 rounded-lg border border-[#E8E3D5] text-[#064442] hover:bg-[#FBF8F0] hover:border-[#B18B35] inline-flex items-center justify-center cursor-pointer"
                            >
                              <i className="ri-edit-line" />
                            </button>
                            <button
                              type="button"
                              onClick={() => regenerateQr(form.id)}
                              title="Regenerate QR"
                              aria-label="Regenerate QR"
                              className="h-8 w-8 rounded-lg border border-[#E8E3D5] text-[#B18B35] hover:bg-[#FBF3DF] inline-flex items-center justify-center cursor-pointer"
                            >
                              <i className="ri-refresh-line" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setSubmissionsForm(form)}
                              title="View Submissions"
                              aria-label="View Submissions"
                              className="h-8 w-8 rounded-lg border border-[#E8E3D5] text-[#064442] hover:bg-[#FBF8F0] inline-flex items-center justify-center cursor-pointer"
                            >
                              <i className="ri-group-line" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingForm(form)}
                              title="Delete Form"
                              aria-label="Delete Form"
                              className="h-8 w-8 rounded-lg border border-[#E8E3D5] text-[#D94B4B] hover:bg-[#FDECEC] inline-flex items-center justify-center cursor-pointer"
                            >
                              <i className="ri-delete-bin-line" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Cards */}
            <div className="lg:hidden divide-y divide-[#EFEAE0]">
              {filteredForms.map((form) => {
                const count = submissionCounts[form.id] ?? 0;
                return (
                  <div key={form.id} className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => setPreviewForm(form)}
                        className="p-1.5 bg-white rounded-xl border border-[#E8E3D5] shrink-0 cursor-pointer"
                      >
                        <QRCodeCanvas
                          value={getFullUrl(form)}
                          size={58}
                          level="M"
                          fgColor="#064442"
                          bgColor="#FFFFFF"
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-[#FBF3DF] text-[#B18B35] text-[10px] font-bold">
                            {form.qrRef}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleFormActive(form.id)}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                              form.active
                                ? "bg-[#E8F6EE] text-[#159447]"
                                : "bg-[#F3F4F6] text-[#6D716B]"
                            }`}
                          >
                            {form.active ? "Active" : "Inactive"}
                          </button>
                        </div>
                        <p className="font-bold text-sm text-[#064442] mt-1">
                          {form.name}
                        </p>
                        <p className="text-xs text-[#6D716B] line-clamp-2 mt-0.5">
                          {form.description || `${form.fields.length} configured fields`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#6D716B] bg-[#FBF8F0] rounded-xl px-3 py-2 border border-[#E8E3D5]">
                      <span>{count} submissions</span>
                      <span>Created {form.createdAt}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewForm(form)}
                        className="h-8 px-2.5 rounded-lg bg-[#064442] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-qr-code-line text-[#D4B86A]" />
                        View QR
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(form)}
                        className="h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-download-2-line" />
                        Download
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePrint(form)}
                        className="h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-printer-line" />
                        Print
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(form)}
                        className="h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-edit-line" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => regenerateQr(form.id)}
                        className="h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs font-semibold text-[#B18B35] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-refresh-line" />
                        Regenerate
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmissionsForm(form)}
                        className="h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-group-line" />
                        Submissions
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(form)}
                        className="h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs font-semibold text-[#064442] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-file-copy-line" />
                        {copiedId === form.id ? "Copied" : "Copy URL"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingForm(form)}
                        className="h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs font-semibold text-[#D94B4B] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <i className="ri-delete-bin-line" />
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Recent Registrations */}
      <FormCard
        title="Recent Registrations"
        description="Latest customer submissions captured across all active QR forms."
        icon="ri-history-line"
      >
        {submissions.length === 0 ? (
          <p className="text-sm text-[#77766F]">
            No registrations submitted yet. Click View QR on any form and open the registration link to test.
          </p>
        ) : (
          <div className="divide-y divide-[#EFEAE0]">
            {submissions.slice(0, 6).map((sub) => (
              <div
                key={sub.id}
                className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-[#064442]">
                      {sub.customerName}
                    </p>
                    <span className="px-2 py-0.5 rounded-full bg-[#FBF3DF] text-[#B18B35] text-[10px] font-bold">
                      {sub.qrRef}
                    </span>
                    <span className="text-xs text-[#6D716B] truncate">
                      {sub.formName}
                    </span>
                  </div>
                  <p className="text-xs text-[#6D716B] mt-0.5">
                    {sub.phone} &bull; Customer ID: {sub.customerId}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-[#77766F]">
                    {formatDateTime(sub.submittedAt)}
                  </span>
                  <Link
                    href="/customers"
                    className="text-xs font-semibold text-[#064442] hover:text-[#B18B35]"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </FormCard>

      {/* Create / Edit Form Drawer */}
      <QrFormBuilderDrawer
        open={builderOpen}
        editingForm={editingForm}
        onClose={() => {
          setBuilderOpen(false);
          setEditingForm(null);
        }}
        onSave={handleSaveForm}
      />

      {/* QR Preview Modal */}
      <QrPreviewModal
        form={previewForm}
        origin={origin}
        onClose={() => setPreviewForm(null)}
      />

      {/* View Form Submissions Drawer */}
      <AnimatePresence>
        {submissionsForm && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSubmissionsForm(null)}
              className="fixed inset-0 bg-[#064442]/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative z-10 w-full max-w-lg bg-[#FBF8F0] h-full shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="shrink-0 bg-[#064442] text-white px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4B86A]">
                    {submissionsForm.qrRef} &bull; {formSubmissions.length} Submissions
                  </p>
                  <h2 className="text-lg font-bold mt-0.5">
                    {submissionsForm.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmissionsForm(null)}
                  aria-label="Close submissions drawer"
                  className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <i className="ri-close-line text-xl" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {formSubmissions.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#E8E3D5] p-8 text-center">
                    <p className="text-sm font-semibold text-[#064442]">
                      No submissions yet
                    </p>
                    <p className="text-xs text-[#6D716B] mt-1">
                      Share or scan this form&apos;s QR code to collect visitor registrations.
                    </p>
                  </div>
                ) : (
                  formSubmissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="bg-white rounded-2xl border border-[#E8E3D5] p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2 border-b border-[#EFEAE0] pb-2">
                        <div>
                          <p className="font-bold text-sm text-[#064442]">
                            {sub.customerName}
                          </p>
                          <p className="text-xs text-[#6D716B]">
                            {sub.phone} &bull; {sub.customerId}
                          </p>
                        </div>
                        <span className="text-[11px] text-[#77766F] shrink-0">
                          {formatDateTime(sub.submittedAt)}
                        </span>
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                        {Object.entries(sub.data).map(([k, v]) => (
                          <div key={k}>
                            <dt className="text-[#77766F]">{k}</dt>
                            <dd className="font-medium text-[#172D2B] break-words">
                              {v || "—"}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingForm && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeletingForm(null)}
              className="fixed inset-0 bg-[#064442]/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-sm bg-white rounded-2xl border border-[#E8E3D5] shadow-2xl p-6 space-y-4"
            >
              <div className="h-11 w-11 rounded-full bg-[#FDECEC] text-[#D94B4B] flex items-center justify-center">
                <i className="ri-delete-bin-line text-xl" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#064442]">
                  Delete {deletingForm.qrRef}?
                </h3>
                <p className="text-xs text-[#6D716B] mt-1 leading-relaxed">
                  Are you sure you want to delete{" "}
                  <strong>{deletingForm.name}</strong>? Existing customer
                  records and past submission history will remain safely stored.
                </p>
              </div>
              <div className="flex gap-2.5 justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setDeletingForm(null)}
                  className="h-10 px-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-xs font-semibold text-[#172D2B] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="h-10 px-4 rounded-xl bg-[#D94B4B] text-white text-xs font-semibold hover:bg-[#b93838] cursor-pointer"
                >
                  Delete Form
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

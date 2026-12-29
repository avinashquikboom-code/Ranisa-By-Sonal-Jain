"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FIELD_TYPE_CATALOG,
  type QrFieldType,
  type QrFormField,
  type QrRegistrationForm,
} from "@/store/qrForms.store";
import { PURPOSE_OF_VISIT_OPTIONS } from "@/types/admin.types";
import { adminInputClass } from "@/components/common/FormField";

interface QrFormBuilderDrawerProps {
  open: boolean;
  editingForm: QrRegistrationForm | null;
  onClose: () => void;
  onSave: (payload: {
    name: string;
    description: string;
    active: boolean;
    fields: QrFormField[];
  }) => void;
}

const DEFAULT_FIELDS: QrFormField[] = [
  { id: "init-1", type: "customer_name", label: "Full Name", required: true },
  { id: "init-2", type: "mobile_number", label: "Mobile Number", required: true },
  { id: "init-3", type: "email", label: "Email Address", required: true },
  {
    id: "init-4",
    type: "purpose_of_visit",
    label: "Purpose of Visit",
    required: true,
    options: [...PURPOSE_OF_VISIT_OPTIONS],
  },
];

export function QrFormBuilderDrawer({
  open,
  editingForm,
  onClose,
  onSave,
}: QrFormBuilderDrawerProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [active, setActive] = useState(true);
  const [fields, setFields] = useState<QrFormField[]>(DEFAULT_FIELDS);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (editingForm) {
      setName(editingForm.name);
      setDescription(editingForm.description);
      setActive(editingForm.active);
      setFields(editingForm.fields.map((f) => ({ ...f, options: f.options ? [...f.options] : undefined })));
    } else {
      setName("");
      setDescription("");
      setActive(true);
      setFields(
        DEFAULT_FIELDS.map((f) => ({
          ...f,
          id: `fld-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          options: f.options ? [...f.options] : undefined,
        }))
      );
    }
    setError(null);
  }, [open, editingForm]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const addField = (type: QrFieldType) => {
    const meta = FIELD_TYPE_CATALOG.find((c) => c.type === type);
    if (!meta) return;
    const newField: QrFormField = {
      id: `fld-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      label: meta.defaultLabel,
      required: type === "customer_name" || type === "mobile_number",
      options:
        type === "purpose_of_visit"
          ? [...PURPOSE_OF_VISIT_OPTIONS]
          : type === "dropdown"
            ? ["Option 1", "Option 2"]
            : undefined,
    };
    setFields((prev) => [...prev, newField]);
  };

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  };

  const updateField = (id: string, patch: Partial<QrFormField>) => {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...patch } : f))
    );
  };

  const moveField = (from: number, to: number) => {
    if (to < 0 || to >= fields.length || from === to) return;
    setFields((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const handleDrop = (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) {
      setDragIdx(null);
      return;
    }
    moveField(dragIdx, targetIdx);
    setDragIdx(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter a Form Name.");
      return;
    }
    if (fields.length === 0) {
      setError("Please add at least one field to the registration form.");
      return;
    }
    setError(null);
    onSave({
      name: name.trim(),
      description: description.trim(),
      active,
      fields,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-builder-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#064442]/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative z-10 w-full max-w-2xl bg-[#FBF8F0] h-full shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 bg-[#064442] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4B86A]">
                  {editingForm ? `Edit Form • ${editingForm.qrRef}` : "New Dynamic QR Form"}
                </p>
                <h2 id="qr-builder-title" className="text-lg sm:text-xl font-bold mt-0.5">
                  {editingForm ? "Edit Registration Form" : "Create Registration Form"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <i className="ri-close-line text-xl" />
              </button>
            </div>

            {/* Body */}
            <form
              onSubmit={handleSubmit}
              className="flex-1 flex flex-col min-h-0 overflow-hidden"
            >
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
                {/* Basic Form Info */}
                <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 sm:p-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Form Name <span className="text-[#D94B4B]">*</span>
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Wedding Customer Registration"
                      className={adminInputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Form Description
                    </label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Short subtitle shown to customers after scanning the QR code..."
                      className="w-full p-3 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white"
                    />
                  </div>

                  <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
                    <div>
                      <p className="text-xs font-semibold text-[#172D2B]">
                        Form Status
                      </p>
                      <p className="text-[11px] text-[#77766F]">
                        Inactive forms show a paused notice when scanned.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={active}
                      onClick={() => setActive((v) => !v)}
                      className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer shrink-0 ${
                        active ? "bg-[#064442]" : "bg-[#CBD5E1]"
                      }`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                          active ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </label>
                </div>

                {/* Add Field Palette */}
                <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B18B35] mb-3">
                    Add Form Fields
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {FIELD_TYPE_CATALOG.map((item) => (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() => addField(item.type)}
                        className="px-3 py-1.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-xs font-semibold text-[#064442] hover:border-[#B18B35] hover:bg-[#FBF3DF]/60 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <i className={`${item.icon} text-[#B18B35]`} />
                        <span>+ {item.defaultLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Configured Fields List (Drag & Drop + Up/Down) */}
                <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#B18B35]">
                      Configured Fields ({fields.length})
                    </p>
                    <span className="text-[11px] text-[#77766F]">
                      Drag to reorder
                    </span>
                  </div>

                  {fields.length === 0 ? (
                    <p className="text-xs text-[#77766F] py-4 text-center">
                      No fields added yet. Use the palette above to add fields.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {fields.map((field, idx) => {
                        const supportsOpts =
                          field.type === "dropdown" ||
                          field.type === "purpose_of_visit";
                        return (
                          <div
                            key={field.id}
                            draggable
                            onDragStart={() => setDragIdx(idx)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => handleDrop(idx)}
                            className={`rounded-xl border p-3 bg-[#FBF8F0] space-y-2.5 transition-colors ${
                              dragIdx === idx
                                ? "border-[#B18B35] opacity-70"
                                : "border-[#E8E3D5]"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                title="Drag to reorder"
                                className="cursor-grab text-[#77766F] hover:text-[#064442] shrink-0"
                              >
                                <i className="ri-draggable text-lg" />
                              </span>

                              <input
                                value={field.label}
                                onChange={(e) =>
                                  updateField(field.id, {
                                    label: e.target.value,
                                  })
                                }
                                placeholder="Field label"
                                className="flex-1 min-w-0 h-9 px-3 rounded-lg bg-white border border-[#E8E3D5] text-xs sm:text-sm font-medium text-[#172D2B] focus:outline-none focus:border-[#064442]"
                              />

                              <button
                                type="button"
                                onClick={() =>
                                  updateField(field.id, {
                                    required: !field.required,
                                  })
                                }
                                className={`h-9 px-2.5 rounded-lg border text-[11px] font-semibold shrink-0 cursor-pointer transition-colors ${
                                  field.required
                                    ? "bg-[#064442] text-white border-[#064442]"
                                    : "bg-white text-[#6D716B] border-[#E8E3D5]"
                                }`}
                              >
                                {field.required ? "Required" : "Optional"}
                              </button>

                              <div className="hidden sm:flex items-center gap-0.5 shrink-0">
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  onClick={() => moveField(idx, idx - 1)}
                                  aria-label="Move field up"
                                  className="h-8 w-7 rounded-lg hover:bg-white text-[#6D716B] disabled:opacity-30 cursor-pointer"
                                >
                                  <i className="ri-arrow-up-s-line" />
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === fields.length - 1}
                                  onClick={() => moveField(idx, idx + 1)}
                                  aria-label="Move field down"
                                  className="h-8 w-7 rounded-lg hover:bg-white text-[#6D716B] disabled:opacity-30 cursor-pointer"
                                >
                                  <i className="ri-arrow-down-s-line" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeField(field.id)}
                                aria-label="Remove field"
                                className="h-8 w-8 rounded-lg hover:bg-[#FDECEC] text-[#D94B4B] flex items-center justify-center shrink-0 cursor-pointer"
                              >
                                <i className="ri-delete-bin-line" />
                              </button>
                            </div>

                            {/* Custom Dropdown / Purpose Options */}
                            {supportsOpts && (
                              <div className="pl-7">
                                <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#6D716B] mb-1">
                                  Dropdown Options (comma separated)
                                </label>
                                <input
                                  value={(field.options ?? []).join(", ")}
                                  onChange={(e) =>
                                    updateField(field.id, {
                                      options: e.target.value
                                        .split(",")
                                        .map((s) => s.trim())
                                        .filter(Boolean),
                                    })
                                  }
                                  placeholder="Option 1, Option 2, Option 3"
                                  className="w-full h-8 px-2.5 rounded-lg bg-white border border-[#E8E3D5] text-xs text-[#172D2B]"
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#D94B4B] bg-[#FDECEC] border border-[#D94B4B]/25 rounded-xl px-3.5 py-2.5">
                    {error}
                  </p>
                )}
              </div>

              {/* Footer Actions */}
              <div className="shrink-0 bg-white border-t border-[#E8E3D5] px-6 py-4 flex flex-col sm:flex-row gap-2.5 justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-11 px-5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm font-semibold text-[#172D2B] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <i className="ri-qr-code-line text-[#D4B86A]" />
                  <span>
                    {editingForm ? "Save Changes" : "Save & Generate QR"}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

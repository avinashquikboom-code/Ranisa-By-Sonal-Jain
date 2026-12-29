"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { useAdminStore } from "@/store/admin.store";
import {
  useQrFormsStore,
  type QrFormField,
} from "@/store/qrForms.store";
import {
  PURPOSE_OF_VISIT_OPTIONS,
  type PurposeOfVisit,
} from "@/types/admin.types";

function normalizeIndianPhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

function isValidIndianMobile(raw: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianPhoneDigits(raw));
}

function fieldIcon(type: QrFormField["type"]): string {
  switch (type) {
    case "customer_name":
      return "ri-user-3-line";
    case "mobile_number":
      return "ri-phone-line";
    case "email":
      return "ri-mail-line";
    case "dob":
      return "ri-cake-2-line";
    case "event_date":
      return "ri-calendar-event-line";
    case "preferred_outfit":
      return "ri-t-shirt-2-line";
    case "address":
      return "ri-map-pin-line";
    default:
      return "ri-input-field";
  }
}

function DynamicRegistrationFormContent() {
  const searchParams = useSearchParams();
  const formIdParam = searchParams.get("form");
  const refParam = searchParams.get("ref");

  const forms = useQrFormsStore((s) => s.forms);
  const addSubmission = useQrFormsStore((s) => s.addSubmission);
  const customers = useAdminStore((s) => s.customers);
  const addCustomer = useAdminStore((s) => s.addCustomer);

  const activeForm = useMemo(() => {
    if (formIdParam) {
      return forms.find((f) => f.id === formIdParam) ?? null;
    }
    if (refParam) {
      return (
        forms.find((f) => f.qrRef.toLowerCase() === refParam.toLowerCase()) ??
        null
      );
    }
    return forms.find((f) => f.active) ?? forms[0] ?? null;
  }, [forms, formIdParam, refParam]);

  const [values, setValues] = useState<Record<string, string>>({});
  const [customPurpose, setCustomPurpose] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    formName: string;
    qrRef: string;
    purposeLabel: string;
    id: string;
    details: Array<{ label: string; value: string }>;
  } | null>(null);

  const setVal = (fieldId: string, val: string) => {
    setValues((prev) => ({ ...prev, [fieldId]: val }));
    if (fieldErrors[fieldId]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldId];
        return next;
      });
    }
    if (duplicateWarning) setDuplicateWarning(null);
  };

  if (!activeForm || !activeForm.active) {
    return (
      <div className="min-h-dvh w-full bg-[#FBF8F0] px-5 sm:px-8 py-7 sm:py-12 flex items-center justify-center">
        <main className="w-full max-w-[540px] bg-white rounded-3xl border border-[#E8E3D5] shadow-[0_12px_36px_rgba(6,68,66,0.08)] overflow-hidden">
          <div
            className="h-1.5 w-full bg-gradient-to-r from-[#064442] via-[#B18B35] to-[#064442]"
            aria-hidden="true"
          />
          <div className="p-6 sm:p-10 text-center space-y-5">
            <Image
              src="/images/branding/ranisa-logo.png"
              alt="RANISA BY SONAL JAIN"
              width={2000}
              height={666}
              priority
              className="h-12 w-auto object-contain mx-auto"
            />
            <span className="h-14 w-14 rounded-full bg-[#FBF3DF] text-[#B18B35] flex items-center justify-center mx-auto">
              <i className="ri-pause-circle-line text-3xl" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#064442]">
                {activeForm
                  ? "This Registration Form is Currently Paused"
                  : "Registration Form Not Found"}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#6D716B] leading-relaxed">
                {activeForm
                  ? `The "${activeForm.name}" (${activeForm.qrRef}) form is temporarily inactive. Please ask our boutique reception desk for assistance.`
                  : "The QR link you scanned does not match an active registration form. Please contact our boutique desk."}
              </p>
            </div>
            <div className="bg-[#FBF8F0] rounded-2xl border border-[#E8E3D5] p-4 text-left space-y-1.5 text-xs sm:text-sm text-[#172D2B]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B18B35]">
                Boutique Contact
              </p>
              <p className="flex items-center gap-2">
                <i className="ri-phone-line text-[#064442]" />
                +91 98765 43210
              </p>
              <p className="flex items-center gap-2">
                <i className="ri-map-pin-line text-[#064442]" />
                Vadodara, Gujarat
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    let phoneVal = "";
    let nameVal = "";
    let emailVal = "";
    let dobVal = "";
    let purposeVal = "";

    for (const field of activeForm.fields) {
      const raw = (values[field.id] ?? "").trim();

      if (field.required && !raw) {
        errs[field.id] = `${field.label} is required.`;
        continue;
      }

      if (raw && field.type === "mobile_number" && !isValidIndianMobile(raw)) {
        errs[field.id] = "Please enter a valid 10-digit Indian mobile number.";
      }

      if (
        raw &&
        field.type === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)
      ) {
        errs[field.id] = "Please enter a valid email address.";
      }

      if (field.type === "purpose_of_visit" && raw === "Other") {
        if (customPurpose.trim().length < 2) {
          errs[`${field.id}-custom`] = "Please specify your purpose of visit.";
        }
      }

      if (field.type === "customer_name" && !nameVal) nameVal = raw;
      if (field.type === "mobile_number" && !phoneVal) phoneVal = raw;
      if (field.type === "email" && !emailVal) emailVal = raw;
      if (field.type === "dob" && !dobVal) dobVal = raw;
      if (field.type === "purpose_of_visit" && !purposeVal) purposeVal = raw;
    }

    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Duplicate customer check by normalized mobile number
    if (phoneVal) {
      const normPhone = normalizeIndianPhoneDigits(phoneVal);
      const existing = customers.find(
        (c) => normalizeIndianPhoneDigits(c.phone) === normPhone
      );
      if (existing) {
        setDuplicateWarning(
          `A customer with this mobile number is already registered (${existing.name} • ${existing.id}). Please check with our reception desk to update your details.`
        );
        return;
      }
    }

    const newId = `CUST-${String(customers.length + 1).padStart(3, "0")}`;
    const today = new Date().toISOString().slice(0, 10);
    const nowIso = new Date().toISOString();

    const mappedPurpose: PurposeOfVisit =
      purposeVal &&
      (PURPOSE_OF_VISIT_OPTIONS as readonly string[]).includes(purposeVal)
        ? (purposeVal as PurposeOfVisit)
        : "General Store Visit";

    const purposeLabel =
      mappedPurpose === "Other" && customPurpose.trim()
        ? customPurpose.trim()
        : mappedPurpose;

    // Build label -> value submission map
    const submissionData: Record<string, string> = {};
    for (const field of activeForm.fields) {
      const raw = (values[field.id] ?? "").trim();
      submissionData[field.label] =
        field.type === "purpose_of_visit" && raw === "Other" && customPurpose.trim()
          ? `Other: ${customPurpose.trim()}`
          : raw;
    }

    const customerName = nameVal || "Guest Visitor";
    const customerPhone = phoneVal || "—";

    addCustomer({
      id: newId,
      name: customerName,
      phone: customerPhone,
      email: emailVal || "—",
      dob: dobVal || "—",
      purposeOfVisit: mappedPurpose,
      customPurpose:
        mappedPurpose === "Other" ? customPurpose.trim() : undefined,
      registrationDate: today,
      registeredAt: nowIso,
      formName: activeForm.name,
      qrRef: activeForm.qrRef,
      source: "QR",
      totalBookings: 0,
      totalSpent: 0,
      lastEvent: "—",
    });

    addSubmission({
      id: `sub-${Date.now()}`,
      formId: activeForm.id,
      formName: activeForm.name,
      qrRef: activeForm.qrRef,
      customerId: newId,
      customerName,
      phone: customerPhone,
      data: submissionData,
      submittedAt: nowIso,
    });

    setSubmitted({
      name: customerName,
      formName: activeForm.name,
      qrRef: activeForm.qrRef,
      purposeLabel,
      id: newId,
      details: Object.entries(submissionData)
        .filter(([, value]) => Boolean(value))
        .map(([label, value]) => ({ label, value })),
    });
  };

  return (
    <div className="min-h-dvh w-full bg-[#FBF8F0] px-5 sm:px-8 py-7 sm:py-12 pb-[calc(2rem+env(safe-area-inset-bottom))] flex items-start sm:items-center justify-center overflow-x-clip">
      <main className="w-full max-w-[600px] bg-white rounded-3xl border border-[#E8E3D5] shadow-[0_12px_36px_rgba(6,68,66,0.08)] overflow-hidden">
        <div
          className="h-1.5 w-full bg-gradient-to-r from-[#064442] via-[#B18B35] to-[#064442]"
          aria-hidden="true"
        />

        <div className="p-5 sm:p-8 md:p-10">
          {/* Branding Header */}
          <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
            <Image
              src="/images/branding/ranisa-logo.png"
              alt="RANISA BY SONAL JAIN"
              width={2000}
              height={666}
              priority
              className="h-12 sm:h-14 w-auto object-contain mb-3"
            />
            {!submitted && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF3DF] text-[#B18B35] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-2">
                  <span>{activeForm.qrRef}</span>
                  <span>&bull;</span>
                  <span>{activeForm.name}</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#064442] tracking-tight">
                  Welcome to RANISA
                </h1>
                <p className="mt-2 text-xs sm:text-sm text-[#6D716B] leading-relaxed max-w-md">
                  {activeForm.description ||
                    "Please complete your details for a personalised boutique experience."}
                </p>
              </>
            )}
          </div>

          {submitted ? (
            <div className="text-center space-y-5 py-1">
              <div className="h-16 w-16 rounded-full bg-[#E8F6EE] text-[#159447] flex items-center justify-center mx-auto">
                <i className="ri-checkbox-circle-fill text-4xl" aria-hidden="true" />
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#064442]">
                  Registration Submitted Successfully
                </h2>
                <p className="mt-1.5 text-sm text-[#6D716B]">
                  Thank you for submitting your details at RANISA Boutique. Our
                  styling team will assist you shortly.
                </p>
              </div>

              <div className="bg-[#FBF8F0] rounded-2xl border border-[#E8E3D5] p-4 sm:p-5 text-left text-sm space-y-2.5">
                <div className="flex justify-between gap-3 border-b border-[#E8E3D5]/70 pb-2">
                  <span className="text-[#6D716B]">Registration ID</span>
                  <strong className="text-[#B18B35]">{submitted.id}</strong>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#E8E3D5]/70 pb-2">
                  <span className="text-[#6D716B]">Registration Form</span>
                  <strong className="text-[#064442] text-right">
                    {submitted.formName} ({submitted.qrRef})
                  </strong>
                </div>
                {submitted.details.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`flex justify-between gap-3 ${
                      idx < submitted.details.length - 1
                        ? "border-b border-[#E8E3D5]/70 pb-2"
                        : ""
                    }`}
                  >
                    <span className="text-[#6D716B]">{item.label}</span>
                    <strong className="text-[#172D2B] text-right break-words max-w-[60%]">
                      {item.value}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-[#E8E3D5] p-4 text-left space-y-2 text-xs sm:text-sm text-[#172D2B]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B18B35] mb-1">
                  Boutique Contact Details
                </p>
                <p className="flex items-center gap-2.5">
                  <i className="ri-phone-line text-[#064442] shrink-0" />
                  <span>+91 98765 43210</span>
                </p>
                <p className="flex items-center gap-2.5 break-all">
                  <i className="ri-mail-line text-[#064442] shrink-0" />
                  <span>info@ranisabysonaljain.com</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <i className="ri-map-pin-line text-[#064442] shrink-0" />
                  <span>Vadodara, Gujarat</span>
                </p>
                <p className="flex items-center gap-2.5 text-[#6D716B]">
                  <i className="ri-time-line text-[#B18B35] shrink-0" />
                  <span>Mon – Sun: 11:00 AM – 8:30 PM</span>
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
              {duplicateWarning && (
                <div className="rounded-xl bg-[#FFF8E6] border border-[#B18B35]/50 p-3.5 text-xs sm:text-sm text-[#172D2B] flex items-start gap-2.5">
                  <i className="ri-error-warning-line text-[#B18B35] text-lg shrink-0 mt-0.5" />
                  <span>{duplicateWarning}</span>
                </div>
              )}

              {activeForm.fields.map((field) => {
                const value = values[field.id] ?? "";
                const err = fieldErrors[field.id];
                const isSelect =
                  field.type === "purpose_of_visit" ||
                  field.type === "dropdown";
                const opts =
                  field.options && field.options.length > 0
                    ? field.options
                    : field.type === "purpose_of_visit"
                      ? [...PURPOSE_OF_VISIT_OPTIONS]
                      : [];

                if (isSelect) {
                  return (
                    <div key={field.id} className="space-y-3">
                      <div>
                        <label
                          htmlFor={field.id}
                          className="block text-xs sm:text-sm font-semibold text-[#172D2B] mb-1.5"
                        >
                          {field.label}{" "}
                          {field.required && (
                            <span className="text-[#D94B4B]">*</span>
                          )}
                        </label>
                        <select
                          id={field.id}
                          required={field.required}
                          value={value}
                          onChange={(e) => setVal(field.id, e.target.value)}
                          className="w-full h-12 px-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm sm:text-[15px] text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white transition-colors"
                        >
                          <option value="">Select {field.label}</option>
                          {opts.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {err && (
                          <p className="mt-1 text-xs text-[#D94B4B]">{err}</p>
                        )}
                      </div>

                      {field.type === "purpose_of_visit" && value === "Other" && (
                        <div>
                          <label
                            htmlFor={`${field.id}-custom`}
                            className="block text-xs sm:text-sm font-semibold text-[#172D2B] mb-1.5"
                          >
                            Specify Purpose{" "}
                            <span className="text-[#D94B4B]">*</span>
                          </label>
                          <input
                            id={`${field.id}-custom`}
                            type="text"
                            required
                            value={customPurpose}
                            onChange={(e) => setCustomPurpose(e.target.value)}
                            placeholder="Enter your visit purpose"
                            className="w-full h-12 px-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm sm:text-[15px] text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white transition-colors"
                          />
                          {fieldErrors[`${field.id}-custom`] && (
                            <p className="mt-1 text-xs text-[#D94B4B]">
                              {fieldErrors[`${field.id}-custom`]}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                }

                if (field.type === "address") {
                  return (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="block text-xs sm:text-sm font-semibold text-[#172D2B] mb-1.5"
                      >
                        {field.label}{" "}
                        {field.required && (
                          <span className="text-[#D94B4B]">*</span>
                        )}
                      </label>
                      <textarea
                        id={field.id}
                        rows={2}
                        required={field.required}
                        value={value}
                        onChange={(e) => setVal(field.id, e.target.value)}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className="w-full p-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm sm:text-[15px] text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white transition-colors"
                      />
                      {err && (
                        <p className="mt-1 text-xs text-[#D94B4B]">{err}</p>
                      )}
                    </div>
                  );
                }

                const inputType =
                  field.type === "mobile_number"
                    ? "tel"
                    : field.type === "email"
                      ? "email"
                      : field.type === "dob" || field.type === "event_date"
                        ? "date"
                        : "text";

                const inputMode =
                  field.type === "mobile_number"
                    ? "tel"
                    : field.type === "email"
                      ? "email"
                      : "text";

                const placeholder =
                  field.type === "mobile_number"
                    ? "+91 98765 43210"
                    : field.type === "email"
                      ? "name@example.com"
                      : `Enter ${field.label.toLowerCase()}`;

                return (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="block text-xs sm:text-sm font-semibold text-[#172D2B] mb-1.5"
                    >
                      {field.label}{" "}
                      {field.required && (
                        <span className="text-[#D94B4B]">*</span>
                      )}
                    </label>
                    <div className="relative">
                      <i
                        className={`${fieldIcon(field.type)} absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B18B35] text-base pointer-events-none`}
                        aria-hidden="true"
                      />
                      <input
                        id={field.id}
                        type={inputType}
                        inputMode={inputMode}
                        required={field.required}
                        max={
                          field.type === "dob"
                            ? new Date().toISOString().slice(0, 10)
                            : undefined
                        }
                        value={value}
                        onChange={(e) => setVal(field.id, e.target.value)}
                        placeholder={placeholder}
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm sm:text-[15px] text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white transition-colors"
                      />
                    </div>
                    {err && (
                      <p className="mt-1 text-xs text-[#D94B4B]">{err}</p>
                    )}
                  </div>
                );
              })}

              <button
                type="submit"
                className="w-full h-12 sm:h-[52px] rounded-xl bg-[#064442] text-white text-sm sm:text-[15px] font-bold hover:bg-[#0C5753] active:scale-[0.99] shadow-sm transition-all cursor-pointer mt-2"
              >
                Submit Registration
              </button>

              <p className="text-center text-[11px] text-[#77766F]">
                UI demo mode — no backend API connected yet.
              </p>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default function CustomerQrRegistrationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh w-full bg-[#FBF8F0] flex items-center justify-center p-6 text-sm text-[#6D716B]">
          Loading registration form...
        </div>
      }
    >
      <DynamicRegistrationFormContent />
    </Suspense>
  );
}

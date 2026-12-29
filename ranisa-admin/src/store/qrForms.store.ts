"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PURPOSE_OF_VISIT_OPTIONS } from "@/types/admin.types";

export type QrFieldType =
  | "customer_name"
  | "mobile_number"
  | "email"
  | "dob"
  | "purpose_of_visit"
  | "event_date"
  | "preferred_outfit"
  | "address"
  | "custom_text"
  | "dropdown";

export interface QrFormField {
  id: string;
  type: QrFieldType;
  label: string;
  required: boolean;
  options?: string[];
}

export interface QrRegistrationForm {
  id: string;
  qrRef: string;
  token: string;
  name: string;
  description: string;
  active: boolean;
  fields: QrFormField[];
  createdAt: string;
  updatedAt: string;
}

export interface QrSubmission {
  id: string;
  formId: string;
  formName: string;
  qrRef: string;
  customerId: string;
  customerName: string;
  phone: string;
  data: Record<string, string>;
  submittedAt: string;
}

export const FIELD_TYPE_CATALOG: Array<{
  type: QrFieldType;
  defaultLabel: string;
  icon: string;
  supportsOptions?: boolean;
}> = [
  { type: "customer_name", defaultLabel: "Customer Name", icon: "ri-user-3-line" },
  { type: "mobile_number", defaultLabel: "Mobile Number", icon: "ri-phone-line" },
  { type: "email", defaultLabel: "Email Address", icon: "ri-mail-line" },
  { type: "dob", defaultLabel: "Date of Birth", icon: "ri-cake-2-line" },
  {
    type: "purpose_of_visit",
    defaultLabel: "Purpose of Visit",
    icon: "ri-compass-3-line",
    supportsOptions: true,
  },
  { type: "event_date", defaultLabel: "Event Date", icon: "ri-calendar-event-line" },
  { type: "preferred_outfit", defaultLabel: "Preferred Outfit", icon: "ri-t-shirt-2-line" },
  { type: "address", defaultLabel: "Address", icon: "ri-map-pin-line" },
  { type: "custom_text", defaultLabel: "Custom Text Field", icon: "ri-input-field" },
  {
    type: "dropdown",
    defaultLabel: "Dropdown Field",
    icon: "ri-list-check-2",
    supportsOptions: true,
  },
];

function makeToken(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

const INITIAL_FORMS: QrRegistrationForm[] = [
  {
    id: "form-wedding",
    qrRef: "QR-001",
    token: "WED27A",
    name: "Wedding Customer Registration",
    description: "Quick registration for wedding outfit trials and family bookings.",
    active: true,
    createdAt: "2026-12-20",
    updatedAt: "2026-12-20",
    fields: [
      { id: "f-w1", type: "customer_name", label: "Full Name", required: true },
      { id: "f-w2", type: "mobile_number", label: "Mobile Number", required: true },
      { id: "f-w3", type: "email", label: "Email Address", required: true },
      { id: "f-w4", type: "dob", label: "Date of Birth", required: true },
      {
        id: "f-w5",
        type: "purpose_of_visit",
        label: "Purpose of Visit",
        required: true,
        options: [...PURPOSE_OF_VISIT_OPTIONS],
      },
      { id: "f-w6", type: "event_date", label: "Wedding / Event Date", required: false },
    ],
  },
  {
    id: "form-bridal",
    qrRef: "QR-002",
    token: "BRD88K",
    name: "Bridal Consultation",
    description: "Private one-on-one bridal styling and lehenga consultation intake.",
    active: true,
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
    fields: [
      { id: "f-b1", type: "customer_name", label: "Bride Full Name", required: true },
      { id: "f-b2", type: "mobile_number", label: "Mobile Number", required: true },
      { id: "f-b3", type: "email", label: "Email Address", required: true },
      { id: "f-b4", type: "event_date", label: "Wedding Date", required: true },
      { id: "f-b5", type: "preferred_outfit", label: "Preferred Bridal Outfit", required: false },
      {
        id: "f-b6",
        type: "dropdown",
        label: "Preferred Colour Palette",
        required: false,
        options: ["Deep Maroon", "Crimson Red", "Ivory & Gold", "Emerald Green", "Pastel Rose"],
      },
    ],
  },
  {
    id: "form-store",
    qrRef: "QR-003",
    token: "STR15M",
    name: "General Store Visit",
    description: "Simple walk-in visitor check-in form for the boutique reception desk.",
    active: true,
    createdAt: "2026-12-25",
    updatedAt: "2026-12-25",
    fields: [
      { id: "f-s1", type: "customer_name", label: "Full Name", required: true },
      { id: "f-s2", type: "mobile_number", label: "Mobile Number", required: true },
      {
        id: "f-s3",
        type: "purpose_of_visit",
        label: "Purpose of Visit",
        required: true,
        options: [...PURPOSE_OF_VISIT_OPTIONS],
      },
    ],
  },
];

const INITIAL_SUBMISSIONS: QrSubmission[] = [
  {
    id: "sub-1",
    formId: "form-bridal",
    formName: "Bridal Consultation",
    qrRef: "QR-002",
    customerId: "CUST-001",
    customerName: "Priya Sharma",
    phone: "+91 98765 43210",
    data: {
      "Bride Full Name": "Priya Sharma",
      "Mobile Number": "+91 98765 43210",
      "Email Address": "priya.sharma@gmail.com",
      "Wedding Date": "2027-01-16",
      "Preferred Bridal Outfit": "Royal Bridal Lehenga",
    },
    submittedAt: "2026-12-20T14:20:00.000Z",
  },
  {
    id: "sub-2",
    formId: "form-wedding",
    formName: "Wedding Customer Registration",
    qrRef: "QR-001",
    customerId: "CUST-004",
    customerName: "Riya Mehta",
    phone: "+91 99099 77889",
    data: {
      "Full Name": "Riya Mehta",
      "Mobile Number": "+91 99099 77889",
      "Email Address": "riya.mehta@gmail.com",
      "Purpose of Visit": "Wedding Outfit Trial",
    },
    submittedAt: "2026-12-26T16:45:00.000Z",
  },
];

interface QrFormsStore {
  forms: QrRegistrationForm[];
  submissions: QrSubmission[];
  createForm: (input: {
    name: string;
    description: string;
    active: boolean;
    fields: QrFormField[];
  }) => QrRegistrationForm;
  updateForm: (
    id: string,
    patch: Partial<Pick<QrRegistrationForm, "name" | "description" | "active" | "fields">>
  ) => void;
  regenerateQr: (id: string) => void;
  toggleFormActive: (id: string) => void;
  deleteForm: (id: string) => void;
  addSubmission: (sub: QrSubmission) => void;
}

export const useQrFormsStore = create<QrFormsStore>()(
  persist(
    (set, get) => ({
      forms: INITIAL_FORMS,
      submissions: INITIAL_SUBMISSIONS,

      createForm: (input) => {
        const existingCount = get().forms.length;
        const nextNum = String(existingCount + 1).padStart(3, "0");
        const today = new Date().toISOString().slice(0, 10);
        const newForm: QrRegistrationForm = {
          id: `form-${Date.now()}`,
          qrRef: `QR-${nextNum}`,
          token: makeToken(),
          name: input.name.trim(),
          description: input.description.trim(),
          active: input.active,
          fields: input.fields,
          createdAt: today,
          updatedAt: today,
        };
        set((s) => ({ forms: [newForm, ...s.forms] }));
        return newForm;
      },

      updateForm: (id, patch) => {
        const today = new Date().toISOString().slice(0, 10);
        set((s) => ({
          forms: s.forms.map((f) =>
            f.id === id ? { ...f, ...patch, updatedAt: today } : f
          ),
        }));
      },

      regenerateQr: (id) => {
        const today = new Date().toISOString().slice(0, 10);
        set((s) => ({
          forms: s.forms.map((f) =>
            f.id === id ? { ...f, token: makeToken(), updatedAt: today } : f
          ),
        }));
      },

      toggleFormActive: (id) =>
        set((s) => ({
          forms: s.forms.map((f) =>
            f.id === id ? { ...f, active: !f.active } : f
          ),
        })),

      deleteForm: (id) =>
        set((s) => ({
          forms: s.forms.filter((f) => f.id !== id),
        })),

      addSubmission: (sub) =>
        set((s) => ({
          submissions: [sub, ...s.submissions],
        })),
    }),
    { name: "ranisa-qr-forms-v1" }
  )
);

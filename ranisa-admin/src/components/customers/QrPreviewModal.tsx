"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import { AnimatePresence, motion } from "framer-motion";
import type { QrRegistrationForm } from "@/store/qrForms.store";

interface QrPreviewModalProps {
  form: QrRegistrationForm | null;
  origin: string;
  onClose: () => void;
}

export function QrPreviewModal({ form, origin, onClose }: QrPreviewModalProps) {
  const qrWrapRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!form) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [form, onClose]);

  const relativePath = form
    ? `/register-customer?form=${form.id}&ref=${form.qrRef}&t=${form.token}`
    : "/register-customer";
  const fullUrl = `${origin}${relativePath}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const canvas = qrWrapRef.current?.querySelector("canvas");
    if (!canvas || !form) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `ranisa-${form.qrRef.toLowerCase()}-${form.name.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.click();
  };

  const handlePrint = () => {
    const canvas = qrWrapRef.current?.querySelector("canvas");
    if (!canvas || !form) return;
    const dataUrl = canvas.toDataURL("image/png");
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

  return (
    <AnimatePresence>
      {form && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#064442]/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md bg-[#FBF8F0] rounded-3xl border border-[#B18B35]/40 shadow-2xl overflow-hidden"
          >
            <div className="bg-white px-6 py-5 border-b border-[#E8E3D5] flex flex-col items-center text-center relative">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close QR preview"
                className="absolute top-4 right-4 h-8 w-8 rounded-full flex items-center justify-center text-[#6D716B] hover:bg-[#FBF8F0] cursor-pointer"
              >
                <i className="ri-close-line text-xl" />
              </button>
              <Image
                src="/images/branding/ranisa-logo.png"
                alt="RANISA BY SONAL JAIN"
                width={2000}
                height={666}
                className="h-10 w-auto object-contain mb-2"
              />
              <span className="px-2.5 py-0.5 rounded-full bg-[#FBF3DF] text-[#B18B35] text-[10px] font-bold uppercase tracking-wider mb-1">
                {form.qrRef}
              </span>
              <h2 className="text-lg font-bold text-[#064442]">{form.name}</h2>
              {form.description && (
                <p className="mt-1 text-xs text-[#6D716B] max-w-xs">
                  {form.description}
                </p>
              )}
            </div>

            <div className="p-6 flex flex-col items-center space-y-4">
              <div
                ref={qrWrapRef}
                className="bg-white p-4 rounded-2xl border border-[#E8E3D5] shadow-xs"
              >
                <QRCodeCanvas
                  value={fullUrl}
                  size={216}
                  level="H"
                  fgColor="#064442"
                  bgColor="#FFFFFF"
                  includeMargin
                />
              </div>

              <div className="w-full flex items-center gap-2 bg-white border border-[#E8E3D5] rounded-xl px-3 py-2">
                <span className="flex-1 text-[11px] text-[#172D2B] break-all">
                  {fullUrl}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="shrink-0 h-7 px-2.5 rounded-lg bg-[#FBF8F0] border border-[#E8E3D5] text-[11px] font-semibold text-[#064442] cursor-pointer"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="w-full grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="h-10 rounded-xl bg-[#064442] text-white text-xs font-semibold hover:bg-[#0C5753] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <i className="ri-download-2-line text-[#D4B86A]" />
                  Download QR
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="h-10 rounded-xl bg-white border border-[#064442] text-[#064442] text-xs font-semibold hover:bg-[#F3EAD3]/60 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <i className="ri-printer-line" />
                  Print QR
                </button>
              </div>

              <div className="w-full flex items-center justify-between pt-1">
                <Link
                  href={relativePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#B18B35] hover:text-[#064442] inline-flex items-center gap-1"
                >
                  <i className="ri-smartphone-line" />
                  Open Registration Form
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 px-4 rounded-xl bg-white border border-[#E8E3D5] text-xs font-semibold text-[#172D2B] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import { AnimatePresence, motion } from "framer-motion";

interface CustomerQrModalProps {
  open: boolean;
  onClose: () => void;
  qrPath?: string;
}

export function CustomerQrModal({
  open,
  onClose,
  qrPath = "/register-customer",
}: CustomerQrModalProps) {
  const qrWrapRef = useRef<HTMLDivElement | null>(null);
  const [qrUrl, setQrUrl] = useState(`https://ranisa-admin.local${qrPath}`);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setQrUrl(`${window.location.origin}${qrPath}`);
    }
  }, [qrPath]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleDownload = () => {
    const canvas = qrWrapRef.current?.querySelector("canvas");
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "ranisa-customer-registration-qr.png";
    link.click();
  };

  const handlePrint = () => {
    const canvas = qrWrapRef.current?.querySelector("canvas");
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const win = window.open("", "_blank", "width=600,height=720");
    if (!win) return;
    win.document.write(`<!DOCTYPE html>
<html>
<head>
<title>RANISA Customer Registration QR</title>
<style>
  body { font-family: Inter, system-ui, sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; background:#FBF8F0; color:#172D2B; }
  .card { background:#fff; border:2px solid #B18B35; border-radius:24px; padding:40px 36px; text-align:center; max-width:380px; }
  img.logo { height:56px; margin-bottom:18px; object-fit:contain; }
  h1 { font-size:22px; color:#064442; margin:0 0 8px; }
  p { font-size:13px; color:#6D716B; margin:0 0 24px; line-height:1.5; }
  img.qr { width:240px; height:240px; display:block; margin:0 auto 18px; border:1px solid #E8E3D5; border-radius:14px; padding:10px; background:#fff; }
  .url { font-size:11px; color:#6D716B; word-break:break-all; }
</style>
</head>
<body>
  <div class="card">
    <img class="logo" src="${window.location.origin}/images/branding/ranisa-logo.png" alt="RANISA" />
    <h1>Customer Registration</h1>
    <p>Scan this QR code to register your customer details.</p>
    <img class="qr" src="${dataUrl}" alt="Registration QR Code" />
    <div class="url">${qrUrl}</div>
  </div>
</body>
</html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-heading"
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
                aria-label="Close QR modal"
                className="absolute top-4 right-4 h-8 w-8 rounded-full flex items-center justify-center text-[#6D716B] hover:bg-[#FBF8F0] hover:text-[#064442] cursor-pointer"
              >
                <i className="ri-close-line text-xl" />
              </button>

              <Image
                src="/images/branding/ranisa-logo.png"
                alt="RANISA BY SONAL JAIN"
                width={2000}
                height={666}
                className="h-11 w-auto object-contain mb-2"
              />
              <h2
                id="qr-modal-heading"
                className="text-xl font-bold text-[#064442]"
              >
                Customer Registration
              </h2>
              <p className="mt-1 text-xs text-[#6D716B] max-w-xs">
                Scan this QR code to register your customer details.
              </p>
            </div>

            <div className="p-6 flex flex-col items-center space-y-4">
              <div
                ref={qrWrapRef}
                className="bg-white p-4 rounded-2xl border border-[#E8E3D5] shadow-xs"
              >
                <QRCodeCanvas
                  value={qrUrl}
                  size={216}
                  level="H"
                  fgColor="#064442"
                  bgColor="#FFFFFF"
                  includeMargin
                />
              </div>

              <div className="w-full text-center">
                <p className="text-[11px] font-medium text-[#6D716B] break-all bg-white border border-[#E8E3D5] rounded-xl px-3 py-2">
                  {qrUrl}
                </p>
                <p className="mt-2 text-[11px] text-[#77766F]">
                  UI demo mode — registrations are stored locally in this browser.
                </p>
              </div>

              <div className="w-full grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="h-10 rounded-xl bg-[#064442] text-white text-xs font-semibold hover:bg-[#0C5753] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <i className="ri-download-2-line text-base text-[#D4B86A]" />
                  Download QR Code
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="h-10 rounded-xl bg-white border border-[#064442] text-[#064442] text-xs font-semibold hover:bg-[#F3EAD3]/60 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <i className="ri-printer-line text-base" />
                  Print QR Code
                </button>
              </div>

              <div className="w-full flex items-center justify-between gap-2 pt-1">
                <Link
                  href={qrPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#B18B35] hover:text-[#064442] inline-flex items-center gap-1"
                >
                  <i className="ri-external-link-line" />
                  Open Registration Page
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 px-5 rounded-xl bg-white border border-[#E8E3D5] text-xs font-semibold text-[#172D2B] hover:border-[#064442] cursor-pointer"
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

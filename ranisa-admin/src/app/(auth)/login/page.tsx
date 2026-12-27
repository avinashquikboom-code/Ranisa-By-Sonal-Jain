"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@ranisabysonaljain.com");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#064442] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#FBF8F0] rounded-3xl border border-[#B18B35]/40 p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-7">
          <Image
            src="/images/branding/ranisa-logo.png"
            alt="RANISA BY SONAL JAIN"
            width={2000}
            height={666}
            className="h-14 w-auto object-contain"
          />
          <span className="mt-2.5 px-3 py-0.5 rounded-full bg-[#B18B35]/15 border border-[#B18B35]/40 text-[#064442] text-[10px] font-bold uppercase tracking-[0.2em]">
            Admin Portal (Demo UI)
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-white border border-[#E7DFCF] text-sm focus:outline-none focus:border-[#064442]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (preview accepts any)"
              className="w-full h-11 px-4 rounded-xl bg-white border border-[#E7DFCF] text-sm focus:outline-none focus:border-[#064442]"
            />
          </div>
          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] transition-colors cursor-pointer"
          >
            Sign In to Dashboard
          </button>
        </form>
        <p className="mt-4 text-[11px] text-center text-[#6D716B]">
          Preview mode — connect JWT auth API before production use.
        </p>
      </div>
    </div>
  );
}

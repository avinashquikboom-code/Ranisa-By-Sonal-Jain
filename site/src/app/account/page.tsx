"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Calendar, MapPin, LogOut, Trash2 } from "lucide-react";
import { useRanisaStore } from "@/store/useStore";
import { useMounted } from "@/hooks/useMounted";
import { formatINR, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

type AuthMode = "login" | "register" | "forgot" | "otp";
type AccountTab = "profile" | "bookings" | "addresses";

export default function AccountPage() {
  const mounted = useMounted();
  const user = useRanisaStore((s) => s.user);
  const signInDemo = useRanisaStore((s) => s.signInDemo);
  const signOut = useRanisaStore((s) => s.signOut);
  const bookings = useRanisaStore((s) => s.bookings);
  const addresses = useRanisaStore((s) => s.addresses);
  const removeAddress = useRanisaStore((s) => s.removeAddress);

  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [tab, setTab] = useState<AccountTab>("bookings");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  if (!mounted) {
    return <div className="min-h-[60vh] bg-[#FBF8F0]" />;
  }

  if (!user) {
    return (
      <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
        <div className="max-w-md mx-auto px-4">
          <SectionHeading
            title="Customer Account"
            subtitle="Preview UI for login, registration, forgot password, and OTP verification."
          />

          <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 shadow-sm">
            <div className="flex gap-2 p-1 bg-[#FBF8F0] rounded-full border border-[#E7DFCF] mb-6">
              {(["login", "register"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setAuthMode(m)}
                  className={cn(
                    "flex-1 h-9 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer",
                    authMode === m
                      ? "bg-[#064442] text-white"
                      : "text-[#6D716B]"
                  )}
                >
                  {m === "login" ? "Sign In" : "Register"}
                </button>
              ))}
            </div>

            {authMode === "otp" ? (
              <div className="space-y-4">
                <p className="text-sm text-[#6D716B]">
                  Enter the 6-digit demo OTP (any 6 digits work in preview mode).
                </p>
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  placeholder="123456"
                  className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-center tracking-[0.4em] text-base font-semibold"
                />
                <button
                  type="button"
                  onClick={() =>
                    signInDemo({
                      name: name || "Guest Customer",
                      email: email || "guest@example.com",
                      phone: phone || "+91 98765 43210",
                    })
                  }
                  className="w-full h-11 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] cursor-pointer"
                >
                  Verify &amp; Continue (Demo)
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className="w-full text-xs text-[#B18B35] hover:underline cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            ) : authMode === "forgot" ? (
              <div className="space-y-4">
                <p className="text-sm text-[#6D716B]">
                  Enter your registered phone or email to preview OTP password
                  reset.
                </p>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email or phone number"
                  className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                />
                <button
                  type="button"
                  onClick={() => setAuthMode("otp")}
                  className="w-full h-11 rounded-full bg-[#064442] text-white text-sm font-medium cursor-pointer"
                >
                  Send OTP (Preview)
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className="w-full text-xs text-[#B18B35] hover:underline cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAuthMode("otp");
                }}
                className="space-y-4"
              >
                {authMode === "register" && (
                  <div>
                    <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                      Full Name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172D2B] mb-1">
                    Phone Number
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full h-11 px-4 rounded-xl border border-[#E7DFCF] bg-[#FBF8F0] text-sm"
                  />
                </div>

                {authMode === "login" && (
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => setAuthMode("forgot")}
                      className="text-xs text-[#B18B35] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full h-11 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] cursor-pointer"
                >
                  {authMode === "login"
                    ? "Continue with OTP"
                    : "Create Demo Account"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-[#E7DFCF]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B18B35] font-semibold">
              Welcome Back
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#064442]">
              {user.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#E7DFCF] bg-white text-sm text-[#064442] hover:bg-[#F3EAD3]/70 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {[
            { id: "bookings", label: "My Bookings", icon: Calendar },
            { id: "profile", label: "Profile", icon: User },
            { id: "addresses", label: "Saved Addresses", icon: MapPin },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as AccountTab)}
                className={cn(
                  "inline-flex items-center gap-2 h-10 px-5 rounded-full text-sm font-medium shrink-0 cursor-pointer transition-colors",
                  tab === t.id
                    ? "bg-[#064442] text-white"
                    : "bg-white border border-[#E7DFCF] text-[#172D2B]"
                )}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "bookings" && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E7DFCF] p-10 text-center">
                <p className="font-display text-xl text-[#064442] mb-2">
                  No bookings yet
                </p>
                <p className="text-sm text-[#6D716B] mb-5">
                  When you submit a rental booking preview, it will appear here.
                </p>
                <Link
                  href="/collections"
                  className="inline-flex h-10 px-6 items-center rounded-full bg-[#064442] text-white text-sm font-medium"
                >
                  Explore Outfits
                </Link>
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-white rounded-2xl border border-[#E7DFCF] p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7DFCF]">
                    <div>
                      <p className="font-display text-lg font-semibold text-[#064442]">
                        {b.bookingRef}
                      </p>
                      <p className="text-xs text-[#6D716B]">
                        Booked on {b.createdAt}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#F3EAD3] text-[#064442] text-xs font-semibold">
                      {b.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#172D2B]">
                    {b.items.map((i) => `${i.productName} (${i.size})`).join(", ")}
                  </p>
                  <p className="text-sm font-bold text-[#064442] mt-2">
                    Total Summary: {formatINR(b.grandTotal)}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "profile" && (
          <div className="max-w-lg bg-white rounded-3xl border border-[#E7DFCF] p-6 space-y-3 text-sm">
            <div>
              <span className="text-[#6D716B]">Full Name:</span>{" "}
              <strong className="text-[#172D2B]">{user.name}</strong>
            </div>
            <div>
              <span className="text-[#6D716B]">Email:</span>{" "}
              <strong className="text-[#172D2B]">{user.email}</strong>
            </div>
            <div>
              <span className="text-[#6D716B]">Phone:</span>{" "}
              <strong className="text-[#172D2B]">{user.phone}</strong>
            </div>
          </div>
        )}

        {tab === "addresses" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white rounded-2xl border border-[#E7DFCF] p-5 flex justify-between gap-3"
              >
                <div className="text-sm">
                  <p className="font-semibold text-[#064442]">{addr.label}</p>
                  <p className="text-[#172D2B] mt-1">{addr.fullName}</p>
                  <p className="text-[#6D716B]">{addr.addressLine}</p>
                  <p className="text-[#6D716B]">
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeAddress(addr.id)}
                  className="text-[#6D716B] hover:text-red-700 h-8 w-8 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

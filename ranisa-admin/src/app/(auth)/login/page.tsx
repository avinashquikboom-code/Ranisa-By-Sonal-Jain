"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid admin email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
  remember: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@ranisabysonaljain.com",
      password: "",
      remember: true,
    },
  });

  const onSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 350);
  };

  return (
    <div className="min-h-dvh bg-[#FBF8F0] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Luxury Editorial Panel (Desktop) */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#064442] overflow-hidden flex-col justify-between p-12 text-white">
        <Image
          src="/images/banners/hero-bridal.jpg"
          alt="Ranisa By Sonal Jain luxury bridal collection"
          fill
          priority
          sizes="50vw"
          className="object-cover object-top opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#064442] via-[#064442]/70 to-[#064442]/50"
          aria-hidden="true"
        />

        {/* Decorative gold frame */}
        <div
          className="pointer-events-none absolute inset-6 border border-[#D4B86A]/30 rounded-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B86A]">
          <i className="ri-vip-crown-2-line text-base" />
          <span>Boutique Management Suite</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-4xl xl:text-[2.75rem] font-semibold leading-tight">
            Manage Elegance,{" "}
            <span className="italic text-[#D4B86A] font-medium block mt-1">
              Effortlessly.
            </span>
          </h2>
          <p className="mt-4 text-sm text-white/80 leading-relaxed">
            Control designer outfit inventory, bridal bookings, pickup &amp;
            return schedules, refundable deposits, and boutique analytics from
            one refined workspace.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Outfits", value: "512+" },
              { label: "Bookings", value: "428" },
              { label: "Avg. Rating", value: "4.9★" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/10 backdrop-blur-sm border border-[#D4B86A]/30 py-3 px-2"
              >
                <p className="font-display text-xl font-bold text-[#D4B86A]">
                  {stat.value}
                </p>
                <p className="text-[11px] text-white/75 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/60">
          © 2026 RANISA BY SONAL JAIN • Vadodara, Gujarat
        </p>
      </div>

      {/* Right Login Card */}
      <div className="lg:col-span-6 flex items-center justify-center p-5 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[440px] bg-white rounded-3xl border border-[#E8E3D5] p-7 sm:p-9 shadow-[0_12px_40px_rgba(6,68,66,0.08)]"
        >
          {/* Logo Header */}
          <div className="flex flex-col items-center text-center mb-7">
            <div className="bg-[#FBF8F0] border border-[#B18B35]/30 rounded-2xl px-5 py-3 mb-3">
              <Image
                src="/images/branding/ranisa-logo.png"
                alt="RANISA BY SONAL JAIN"
                width={2000}
                height={666}
                priority
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FBF3DF] border border-[#B18B35]/40 text-[#064442] text-[10px] font-bold uppercase tracking-[0.2em]">
              <i className="ri-shield-user-line text-[#B18B35]" />
              Admin Panel Login
            </span>
            <h1 className="mt-4 font-display text-2xl sm:text-[1.75rem] font-semibold text-[#064442]">
              Welcome Back
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#77766F]">
              Sign in with your administrator credentials to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-[#172D2B] mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative">
                <i className="ri-mail-line absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B18B35] text-base" />
                <input
                  id="admin-email"
                  type="email"
                  {...register("email")}
                  placeholder="admin@ranisabysonaljain.com"
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white transition-colors"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-[11px] text-[#D94B4B]">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#172D2B] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <i className="ri-lock-password-line absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B18B35] text-base" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="Enter your password"
                  className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm text-[#172D2B] focus:outline-none focus:border-[#064442] focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77766F] hover:text-[#064442] cursor-pointer"
                >
                  <i
                    className={
                      showPassword ? "ri-eye-off-line text-lg" : "ri-eye-line text-lg"
                    }
                  />
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-[11px] text-[#D94B4B]">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="inline-flex items-center gap-2 text-[#172D2B] cursor-pointer">
                <input
                  type="checkbox"
                  {...register("remember")}
                  className="h-4 w-4 rounded accent-[#064442]"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setForgotSent(true)}
                className="font-semibold text-[#B18B35] hover:text-[#064442] cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            {forgotSent && (
              <p className="text-[11px] text-[#064442] bg-[#FBF3DF] border border-[#B18B35]/30 rounded-xl p-2.5">
                Password reset requests require backend email/JWT configuration.
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[#064442] text-white text-sm font-semibold hover:bg-[#0C5753] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin text-lg" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <i className="ri-arrow-right-line text-base" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-[11px] text-[#77766F]">
            Demo UI preview — connect backend JWT authentication before
            production deployment.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

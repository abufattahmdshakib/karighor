"use client";

import React from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import useLoginController from "../utils/loginController";

export default function LoginForm() {
  const {
    phone,
    password,
    showPassword,
    loading,
    handlePhoneChange,
    handlePasswordChange,
    togglePasswordVisibility,
    handleFillCredentials,
    isValid,
    handleLogin,
  } = useLoginController();

  return (
    <div className="flex min-h-screen flex-col bg-white px-6 py-10 justify-center">
      {/* Brand Logo & Header */}
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#04112A] text-3xl font-black text-white shadow-sm">
          K
        </div>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-black">Karigor</h1>
        <p className="mt-1.5 text-sm font-semibold text-gray-500">
          নাপিতদের জন্য ডেইলি ওয়ার্ক অ্যাপ
        </p>
      </div>

      {/* Demo Credentials */}
      <div className="mt-8 flex items-center justify-between rounded-2xl border border-dashed border-gray-200 bg-[#F9FAFB] p-4 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-black">
            <span>🔑</span>
            <span>Demo Credentials</span>
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Phone: <span className="font-semibold text-black">01700000000</span>
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            Password: <span className="font-semibold text-black">karigor123</span>
          </p>
        </div>
        <button
          onClick={handleFillCredentials}
          type="button"
          className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-extrabold text-black shadow-sm transition-all hover:bg-gray-50 active:scale-95"
        >
          Fill
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="mt-6 flex flex-col">
        {/* Phone Input */}
        <div>
          <label className="block text-[13px] font-bold text-black uppercase tracking-wider mb-2 pl-1">
            Phone Number
          </label>
          <input
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={handlePhoneChange}
            placeholder="01XXXXXXXXX"
            disabled={loading}
            className="h-14 w-full rounded-2xl border border-gray-200 bg-[#F9FAFB] px-4 text-[15px] text-black outline-none transition-all focus:border-black focus:bg-white"
          />
        </div>

        {/* Password Input */}
        <div className="mt-5">
          <label className="block text-[13px] font-bold text-black uppercase tracking-wider mb-2 pl-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={handlePasswordChange}
              placeholder="Your password"
              disabled={loading}
              className="h-14 w-full rounded-2xl border border-gray-200 bg-[#F9FAFB] pl-4 pr-12 text-[15px] text-black outline-none transition-all focus:border-black focus:bg-white"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <Link
          href="#"
          className="mt-3.5 text-right text-xs font-bold text-[#475467] hover:text-black hover:underline"
        >
          Forgot Password?
        </Link>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isValid() || loading}
          className={`mt-8 flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl font-bold transition-all ${
            loading
              ? "bg-[#E4E7EC] text-[#98A2B3] cursor-not-allowed"
              : isValid()
                ? "bg-[#04112A] text-white shadow-md active:scale-[0.98]"
                : "bg-[#E4E7EC] text-[#98A2B3] cursor-not-allowed"
          }`}
        >
          {loading && (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          )}
          <span>{loading ? "Logging in..." : "Login"}</span>
        </button>
      </form>

      {/* Footer Link */}
      <p className="mt-8 text-center text-sm font-semibold text-gray-400">
        Don't have an account?
        <Link href="/signup" className="pl-1 font-extrabold text-[#04112A] hover:underline">
          Create Account
        </Link>
      </p>
    </div>
  );
}

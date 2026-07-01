"use client";

import React from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import useSignupController from "../utils/signupController";

export default function SignupForm() {
  const {
    fullName,
    phone,
    password,
    confirmPassword,
    showPassword,
    showConfirmPassword,
    loading,
    handleNameChange,
    handlePhoneChange,
    handlePasswordChange,
    handleConfirmPasswordChange,
    togglePasswordVisibility,
    toggleConfirmPasswordVisibility,
    isValid,
    handleSignup,
  } = useSignupController();

  return (
    <div className="flex min-h-screen flex-col bg-white px-6 py-10 justify-center">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-black">Create Account</h1>
        <p className="mt-2 text-sm font-semibold text-gray-500">
          Set up your Karigor barber profile
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSignup} className="mt-8 flex flex-col">
        {/* Full Name */}
        <div>
          <label className="block text-[13px] font-bold text-black uppercase tracking-wider mb-2 pl-1">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={handleNameChange}
            placeholder="Your full name"
            disabled={loading}
            className="h-14 w-full rounded-2xl border border-gray-200 bg-[#F9FAFB] px-4 text-[15px] text-black outline-none transition-all focus:border-black focus:bg-white"
          />
        </div>

        {/* Phone Number */}
        <div className="mt-4">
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

        {/* Password */}
        <div className="mt-4">
          <label className="block text-[13px] font-bold text-black uppercase tracking-wider mb-2 pl-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={handlePasswordChange}
              placeholder="Create a password"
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

        {/* Confirm Password */}
        <div className="mt-4">
          <label className="block text-[13px] font-bold text-black uppercase tracking-wider mb-2 pl-1">
            Confirm Password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              placeholder="Repeat password"
              disabled={loading}
              className="h-14 w-full rounded-2xl border border-gray-200 bg-[#F9FAFB] pl-4 pr-12 text-[15px] text-black outline-none transition-all focus:border-black focus:bg-white"
            />
            <button
              type="button"
              onClick={toggleConfirmPasswordVisibility}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Submit */}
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
          <span>{loading ? "Creating..." : "Create Account"}</span>
        </button>
      </form>

      {/* Footer */}
      <p className="mt-8 text-center text-sm font-semibold text-gray-400">
        Already have an account?
        <Link href="/login" className="pl-1 font-extrabold text-[#04112A] hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}

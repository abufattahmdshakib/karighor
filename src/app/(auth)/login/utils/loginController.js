"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function useLoginController() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhone(value.slice(0, 11));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleFillCredentials = () => {
    setPhone("01700000000");
    setPassword("karigor123");
  };

  const isValid = () => {
    return phone.length === 11 && password.length >= 6;
  };

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    if (!isValid() || loading) return;

    try {
      setLoading(true);
      // Simulate API verification call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push("/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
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
  };
}

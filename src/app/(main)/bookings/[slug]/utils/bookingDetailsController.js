"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { mockBookingsList } from "../../data/bookingsMock";

export default function useBookingDetailsController(slug) {
  const router = useRouter();

  // Find matching booking details by slug
  const booking = mockBookingsList.find((b) => b.slug === slug) || mockBookingsList[0];

  // Track service progress state ("upcoming", "started", "completed")
  const [serviceState, setServiceState] = useState("upcoming");
  const [isConfirmStartOpen, setIsConfirmStartOpen] = useState(false);

  // Sync state with localStorage to persist during route redirection
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`service-state-${slug}`);
      if (saved) {
        setServiceState(saved);
      }
    }
  }, [slug]);

  const handleBack = () => {
    router.back();
  };

  const handleStartClick = () => {
    if (serviceState === "upcoming") {
      setIsConfirmStartOpen(true);
    } else if (serviceState === "started") {
      // Route to complete service page
      router.push(`/bookings/${slug}/complete`);
    }
  };

  const handleStartConfirm = () => {
    setServiceState("started");
    if (typeof window !== "undefined") {
      localStorage.setItem(`service-state-${slug}`, "started");
    }
    setIsConfirmStartOpen(false);
  };

  const handleCancelStart = () => {
    setIsConfirmStartOpen(false);
  };

  const handleCallSalon = () => {
    alert(`Calling salon at ${booking.salon}...`);
  };

  const handleViewCustomer = () => {
    router.push(`/customers/${booking.slug}`);
  };

  return {
    booking,
    serviceState,
    isConfirmStartOpen,
    handleBack,
    handleStartClick,
    handleStartConfirm,
    handleCancelStart,
    handleCallSalon,
    handleViewCustomer,
  };
}

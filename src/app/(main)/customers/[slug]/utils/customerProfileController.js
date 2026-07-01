"use client";

import { useRouter } from "next/navigation";
import { mockCustomersList } from "../../data/customersMock";

export default function useCustomerProfileController(slug) {
  const router = useRouter();

  // Find matching customer details by slug
  const customer = mockCustomersList.find((c) => c.slug === slug) || mockCustomersList[0];

  const handleBack = () => {
    router.back();
  };

  const handleBookingRowClick = (bookingSlug) => {
    router.push(`/bookings/${bookingSlug}`);
  };

  const handleEditNote = () => {
    alert("Stylist customer note edit mode toggled...");
  };

  return {
    customer,
    handleBack,
    handleBookingRowClick,
    handleEditNote,
  };
}

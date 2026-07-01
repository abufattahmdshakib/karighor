"use client";

import { useRouter } from "next/navigation";

export default function useRankingDetailsController() {
  const router = useRouter();

  const handleBack = () => {
    router.push("/profile/my-profile");
  };

  const handleViewLoyalCustomers = () => {
    router.push("/customers");
  };

  return {
    handleBack,
    handleViewLoyalCustomers,
  };
}

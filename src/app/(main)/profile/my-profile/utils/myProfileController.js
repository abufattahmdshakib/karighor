"use client";

import { useRouter } from "next/navigation";

export default function useMyProfileController() {
  const router = useRouter();

  const handleBack = () => {
    router.push("/profile");
  };

  const handleRankingClick = () => {
    router.push("/profile/my-profile/ranking-details");
  };

  const handleRatingsClick = () => {
    router.push("/profile/ratings");
  };

  return {
    handleBack,
    handleRankingClick,
    handleRatingsClick,
  };
}

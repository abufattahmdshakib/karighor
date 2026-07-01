"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockRatingStats, mockReviews } from "../data/ratingsMock";

export default function useRatingsController() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");

  const filterOptions = ["All", "5 ★ (3)", "4 ★ (2)", "3 ★ (1)", "2 ★ (0)", "1 ★ (0)"];

  const handleBack = () => {
    router.push("/profile");
  };

  const handleBarClick = (stars) => {
    const currentActiveStars = activeFilter === "All" ? null : parseInt(activeFilter[0], 10);
    if (currentActiveStars === stars) {
      setActiveFilter("All");
    } else {
      const matchedOption = filterOptions.find((opt) => opt.startsWith(stars.toString()));
      if (matchedOption) {
        setActiveFilter(matchedOption);
      } else {
        setActiveFilter(`${stars} ★ (0)`);
      }
    }
  };

  const filteredReviews = mockReviews.filter((review) => {
    if (activeFilter === "All") return true;
    if (activeFilter.startsWith("5")) return review.rating === 5;
    if (activeFilter.startsWith("4")) return review.rating === 4;
    if (activeFilter.startsWith("3")) return review.rating === 3;
    if (activeFilter.startsWith("2")) return review.rating === 2;
    if (activeFilter.startsWith("1")) return review.rating === 1;
    return true;
  });

  return {
    activeFilter,
    setActiveFilter,
    filterOptions,
    stats: mockRatingStats,
    reviews: filteredReviews,
    handleBack,
    handleBarClick,
  };
}

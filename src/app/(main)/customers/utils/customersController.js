"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockCustomersList } from "../data/customersMock";

export default function useCustomersController() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Recent");

  const filterTabs = ["Recent", "Most Visits", "Highest Rating"];

  const handleCardClick = (slug) => {
    router.push(`/customers/${slug}`);
  };

  const getFilteredCustomers = () => {
    // 1. Apply Search Query
    let result = [...mockCustomersList];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.clientName.toLowerCase().includes(q) ||
          c.faveService.toLowerCase().includes(q)
      );
    }

    // 2. Apply Sort Filters
    switch (activeFilter) {
      case "Most Visits":
        return result.sort((a, b) => b.visits - a.visits);
      case "Highest Rating":
        return result.sort((a, b) => b.rating - a.rating);
      case "Recent":
      default:
        // Already sorted by recent date in mock data
        return result;
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filterTabs,
    filteredCustomers: getFilteredCustomers(),
    handleCardClick,
  };
}

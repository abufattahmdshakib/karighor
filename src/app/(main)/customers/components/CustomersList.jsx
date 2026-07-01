"use client";

import React from "react";
import useCustomersController from "../utils/customersController";
import CustomersHeader from "./CustomersHeader";
import CustomersMetrics from "./CustomersMetrics";
import CustomersSearch from "./CustomersSearch";
import CustomersFilters from "./CustomersFilters";
import CustomersItemCard from "./CustomersItemCard";

export default function CustomersList() {
  const {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filterTabs,
    filteredCustomers,
    handleCardClick,
  } = useCustomersController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <CustomersHeader />

      {/* Main Body */}
      <div className="scrollbar-hide flex-1 overflow-y-auto bg-white flex flex-col">
        
        {/* Top metrics summary cards */}
        <CustomersMetrics />

        {/* Search bar */}
        <CustomersSearch value={searchQuery} onChange={setSearchQuery} />

        {/* Filters selection tabs */}
        <CustomersFilters
          tabs={filterTabs}
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
        />

        {/* Scrollable list content */}
        <div className="scrollbar-hide flex-1 overflow-y-auto bg-[#FAFAFA] px-6 py-5 mt-5">
          <div className="flex flex-col gap-4 pb-28">
            {filteredCustomers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <p className="text-sm font-semibold">No customers found</p>
              </div>
            ) : (
              filteredCustomers.map((customer) => (
                <CustomersItemCard
                  key={customer.slug}
                  customer={customer}
                  onClick={() => handleCardClick(customer.slug)}
                />
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

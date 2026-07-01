"use client";

import React from "react";
import useInventoryController from "../utils/inventoryController";
import InventoryHeader from "./InventoryHeader";
import InventoryNoticeBanner from "./InventoryNoticeBanner";
import InventoryList from "./InventoryList";
import RequestProductBottomSheet from "./RequestProductBottomSheet";

export default function Inventory() {
  const {
    inventoryList,
    isRequestSheetOpen,
    selectedItem,
    setSelectedItem,
    quantity,
    setQuantity,
    note,
    setNote,
    isSending,
    handleBack,
    handleOpenRequestSheet,
    handleCloseRequestSheet,
    handleSendRequest,
  } = useInventoryController();

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <InventoryHeader onBack={handleBack} />

      {/* Notice Info Banner */}
      <InventoryNoticeBanner />

      {/* Main scrollable list body */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-5 bg-white">
        <InventoryList
          items={inventoryList}
          onOpenRequest={handleOpenRequestSheet}
        />
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="px-6 py-4 bg-white border-t border-gray-50 shrink-0 pb-24">
        <button
          onClick={() => handleOpenRequestSheet(null)}
          type="button"
          className="w-full rounded-2xl bg-black py-4 text-center text-sm font-extrabold text-white transition-all hover:bg-gray-900 active:scale-[0.98] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
        >
          Request Product
        </button>
      </div>

      {/* Request Product Bottom Sheet Modal */}
      <RequestProductBottomSheet
        isOpen={isRequestSheetOpen}
        onClose={handleCloseRequestSheet}
        items={inventoryList}
        selectedItem={selectedItem}
        onSelectItem={setSelectedItem}
        quantity={quantity}
        onChangeQuantity={setQuantity}
        note={note}
        onChangeNote={setNote}
        isSending={isSending}
        onSend={handleSendRequest}
      />
    </div>
  );
}

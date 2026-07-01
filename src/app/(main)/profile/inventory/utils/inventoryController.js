"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockInventory } from "../data/inventoryMock";

export default function useInventoryController() {
  const router = useRouter();

  const [inventoryList] = useState(mockInventory);
  
  // Modal Sheet states
  const [isRequestSheetOpen, setIsRequestSheetOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Form input fields
  const [quantity, setQuantity] = useState("1");
  const [note, setNote] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleBack = () => {
    router.push("/profile");
  };

  const handleOpenRequestSheet = (item = null) => {
    setSelectedItem(item);
    // Reset form fields
    setQuantity("1");
    setNote("");
    setIsRequestSheetOpen(true);
  };

  const handleCloseRequestSheet = () => {
    setIsRequestSheetOpen(false);
  };

  const handleSendRequest = async () => {
    setIsSending(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSending(false);
    setIsRequestSheetOpen(false);
    // Alert or confirmation notification can show
  };

  return {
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
  };
}

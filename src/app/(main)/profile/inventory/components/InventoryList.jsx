"use client";

import React from "react";
import InventoryItemCard from "./InventoryItemCard";

export default function InventoryList({ items, onOpenRequest }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <InventoryItemCard
          key={item.id}
          item={item}
          onOpenRequest={onOpenRequest}
        />
      ))}
    </div>
  );
}

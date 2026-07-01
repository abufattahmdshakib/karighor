"use client";

import React from "react";

export default function CompleteServiceNotesForm({ notes, onChangeNotes }) {
  return (
    <div className="mt-6">
      <label className="block text-xs font-bold text-black uppercase tracking-widest mb-2 pl-1">
        Add Note (Optional)
      </label>
      <textarea
        value={notes}
        onChange={(e) => onChangeNotes(e.target.value)}
        placeholder="Any notes about this service..."
        rows={4}
        className="w-full resize-none rounded-[24px] border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#04112A] placeholder-gray-300 outline-none transition-colors focus:border-black"
      />
    </div>
  );
}

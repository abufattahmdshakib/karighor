"use client";

import React from "react";
import useCompleteController from "../utils/completeController";
import CompleteServiceHeader from "./CompleteServiceHeader";
import CompleteServiceSummary from "./CompleteServiceSummary";
import CompleteServiceEarningBanner from "./CompleteServiceEarningBanner";
import CompleteServiceNotesForm from "./CompleteServiceNotesForm";
import CompleteServiceConfirmationDialog from "./CompleteServiceConfirmationDialog";

export default function CompleteService({ slug }) {
  const {
    booking,
    notes,
    setNotes,
    isConfirmCompleteOpen,
    handleBack,
    handleCompleteClick,
    handleConfirmComplete,
    handleCancelComplete,
  } = useCompleteController(slug);

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <CompleteServiceHeader onBack={handleBack} />

      {/* Main Form content */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-6">
        <div className="flex flex-col pb-24">
          
          {/* Summary table card */}
          <CompleteServiceSummary booking={booking} />

          {/* Earnings Black Banner card */}
          <CompleteServiceEarningBanner earning={booking.earning} />

          {/* Form input notes */}
          <CompleteServiceNotesForm notes={notes} onChangeNotes={setNotes} />

          {/* Complete trigger button */}
          <button
            onClick={handleCompleteClick}
            type="button"
            className="mt-8 w-full rounded-2xl bg-black py-3 text-center text-sm font-extrabold text-white transition-all hover:bg-gray-900 active:scale-[0.98]"
          >
            Complete Service
          </button>

        </div>
      </div>

      {/* Complete service confirmation center modal dialog */}
      <CompleteServiceConfirmationDialog
        isOpen={isConfirmCompleteOpen}
        onCancel={handleCancelComplete}
        onConfirm={handleConfirmComplete}
      />
    </div>
  );
}

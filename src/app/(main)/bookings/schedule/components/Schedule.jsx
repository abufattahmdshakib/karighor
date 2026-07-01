"use client";

import React from "react";
import useScheduleController from "../utils/scheduleController";
import ScheduleHeader from "./ScheduleHeader";
import ScheduleDateSlider from "./ScheduleDateSlider";
import ScheduleSlotCard from "./ScheduleSlotCard";

export default function Schedule() {
  const {
    selectedDay,
    setSelectedDay,
    days,
    scheduleSlots,
    handleBack,
    handleCardClick,
  } = useScheduleController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <ScheduleHeader onBack={handleBack} />

      {/* Date Strips */}
      <ScheduleDateSlider
        days={days}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
      />

      {/* Timeline slots */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-5 bg-white">
        <div className="flex flex-col gap-5 pb-28">
          {selectedDay === 17 ? (
            scheduleSlots.map((slot, index) => (
              <ScheduleSlotCard
                key={index}
                slot={slot}
                onClickCard={handleCardClick}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <p className="text-sm font-semibold">No appointments scheduled for June {selectedDay}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import useSettingsController from "../utils/settingsController";
import SettingsHeader from "./SettingsHeader";
import SettingsMenu from "./SettingsMenu";
import WorkingHours from "./WorkingHours";
import TimePickerBottomSheet from "./TimePickerBottomSheet";

export default function Settings() {
  const {
    activeScreen,
    setActiveScreen,
    pushNotifications,
    setPushNotifications,
    newBookingAlerts,
    setNewBookingAlerts,
    ratingReceived,
    setRatingReceived,
    availabilityReminders,
    setAvailabilityReminders,
    workingDays,
    toggleWorkingDay,
    startTime,
    endTime,
    setStartTime,
    setEndTime,
    slotDuration,
    setSlotDuration,
    activeBottomSheet,
    setActiveBottomSheet,
    isSaving,
    handleBack,
    handleSave,
    timeOptions,
  } = useSettingsController();

  const isSettings = activeScreen === "settings";

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <SettingsHeader 
        title={isSettings ? "Settings" : "Set your working time"} 
        onBack={handleBack} 
      />

      {/* Main Screen Content */}
      <div className="scrollbar-hide flex-1 overflow-y-auto flex flex-col bg-white">
        {isSettings ? (
          <SettingsMenu
            pushNotifications={pushNotifications}
            setPushNotifications={setPushNotifications}
            newBookingAlerts={newBookingAlerts}
            setNewBookingAlerts={setNewBookingAlerts}
            ratingReceived={ratingReceived}
            setRatingReceived={setRatingReceived}
            availabilityReminders={availabilityReminders}
            setAvailabilityReminders={setAvailabilityReminders}
            startTime={startTime}
            endTime={endTime}
            workingDays={workingDays}
            onNavigateToWorkingHours={() => setActiveScreen("working-hours")}
          />
        ) : (
          <WorkingHours
            workingDays={workingDays}
            toggleWorkingDay={toggleWorkingDay}
            startTime={startTime}
            endTime={endTime}
            slotDuration={slotDuration}
            setSlotDuration={setSlotDuration}
            onClickStartTime={() => setActiveBottomSheet("start")}
            onClickEndTime={() => setActiveBottomSheet("end")}
            isSaving={isSaving}
            onSave={handleSave}
          />
        )}
      </div>

      {/* Start/End Time Picker Bottom Sheets */}
      <TimePickerBottomSheet
        isOpen={activeBottomSheet === "start"}
        title="Select Start Time"
        selectedValue={startTime}
        options={timeOptions}
        onSelect={setStartTime}
        onClose={() => setActiveBottomSheet("none")}
      />

      <TimePickerBottomSheet
        isOpen={activeBottomSheet === "end"}
        title="Select End Time"
        selectedValue={endTime}
        options={timeOptions}
        onSelect={setEndTime}
        onClose={() => setActiveBottomSheet("none")}
      />
    </div>
  );
}

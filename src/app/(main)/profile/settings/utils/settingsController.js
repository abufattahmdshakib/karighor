"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function useSettingsController() {
  const router = useRouter();

  // Navigation state
  const [activeScreen, setActiveScreen] = useState("settings"); // "settings" | "working-hours"

  // Notification Toggles
  const [pushNotifications, setPushNotifications] = useState(true);
  const [newBookingAlerts, setNewBookingAlerts] = useState(true);
  const [ratingReceived, setRatingReceived] = useState(true);
  const [availabilityReminders, setAvailabilityReminders] = useState(false);

  // Working Hours States
  const [workingDays, setWorkingDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("20:00");
  const [slotDuration, setSlotDuration] = useState("30min");

  // Bottom Sheet state: "none" | "start" | "end"
  const [activeBottomSheet, setActiveBottomSheet] = useState("none");

  // Save Loading state
  const [isSaving, setIsSaving] = useState(false);

  const handleBack = () => {
    if (activeScreen === "working-hours") {
      setActiveScreen("settings");
    } else {
      router.push("/profile");
    }
  };

  const toggleWorkingDay = (day) => {
    setWorkingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API request latency
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    router.push("/dashboard");
  };

  const timeOptions = [
    "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
    "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
  ];

  return {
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
  };
}

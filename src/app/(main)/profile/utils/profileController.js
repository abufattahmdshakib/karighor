"use client";

import { useRouter } from "next/navigation";

export default function useProfileController() {
  const router = useRouter();

  const handleOptionClick = (optionName) => {
    switch (optionName) {
      case "Earnings":
        router.push("/earnings");
        break;
      case "Booking History":
        router.push("/bookings");
        break;
      case "Ratings & Reviews":
        router.push("/profile/ratings");
        break;
      case "Inventory View":
        router.push("/profile/inventory");
        break;
      case "Notifications":
        alert("Opening stylist announcements & notification log...");
        break;
      case "Settings":
        router.push("/profile/settings");
        break;
      case "Help & Support":
        alert("Contacting Karigor support representative...");
        break;
      case "Language / ভাষা":
        alert("Toggling account localization: English / বাংলা");
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.clear();
    }
    router.replace("/login");
  };

  const handleProfileCardClick = () => {
    router.push("/profile/my-profile");
  };

  return {
    handleOptionClick,
    handleLogout,
    handleProfileCardClick,
  };
}

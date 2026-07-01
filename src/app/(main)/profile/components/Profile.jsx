"use client";

import React from "react";
import { LogOut } from "lucide-react";
import useProfileController from "../utils/profileController";
import ProfileHeader from "./ProfileHeader";
import ProfileCard from "./ProfileCard";
import ProfileMenu from "./ProfileMenu";
import { menuOptions } from "../data/profileMock";

export default function Profile() {
  const { handleOptionClick, handleLogout, handleProfileCardClick } = useProfileController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <ProfileHeader />

      {/* Main body scrollable container */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-5 bg-[#FAFAFA]">
        <div className="flex flex-col pb-28">

          {/* User profile details block card */}
          <ProfileCard
            name="Rahim Uddin"
            salon="Star Barber & Salon"
            location="Mirpur"
            rating="4.8"
            rank="#3"
            loyalCount="47"
            status="Available Now"
            onClick={handleProfileCardClick}
          />

          {/* Menu Actions list */}
          <ProfileMenu options={menuOptions} onOptionClick={handleOptionClick} />

          {/* Logout Action Button */}
          <button
            onClick={handleLogout}
            type="button"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white py-4 text-center text-sm font-extrabold text-[#B45309] hover:bg-amber-50/10 active:scale-[0.98] transition-all"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>

        </div>
      </div>
    </div>
  );
}

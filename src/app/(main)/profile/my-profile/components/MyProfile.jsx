"use client";

import React from "react";
import useMyProfileController from "../utils/myProfileController";
import MyProfileHeader from "./MyProfileHeader";
import ProfileCompletionBar from "./ProfileCompletionBar";
import MyProfileUserCard from "./MyProfileUserCard";
import MyProfileSkills from "./MyProfileSkills";
import MyProfileExperience from "./MyProfileExperience";
import MyProfileNavigationLinks from "./MyProfileNavigationLinks";
import { mockSkills, mockExperiences } from "../data/myProfileMock";

export default function MyProfile() {
  const {
    handleBack,
    handleRankingClick,
    handleRatingsClick,
  } = useMyProfileController();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <MyProfileHeader onBack={handleBack} />

      {/* Main scrollable body */}
      <div className="scrollbar-hide flex-1 overflow-y-auto px-6 py-5 bg-white">
        <div className="flex flex-col pb-28">
          
          {/* Progress completion bar */}
          <ProfileCompletionBar percentage={78} />

          {/* User profile cards metrics */}
          <MyProfileUserCard
            name="Rahim Uddin"
            location="Mirpur, Dhaka"
            exp="7 yrs exp."
            salon="Star Barber & Salon"
            rating="4.8"
            rank="#3"
            loyalCount="47"
            reviewsCount="89"
          />

          {/* Skills tags list */}
          <MyProfileSkills skills={mockSkills} />

          {/* Experience timeline */}
          <MyProfileExperience experiences={mockExperiences} />

          {/* Bottom navigation hooks */}
          <MyProfileNavigationLinks
            onRankingClick={handleRankingClick}
            onRatingsClick={handleRatingsClick}
          />

        </div>
      </div>
    </div>
  );
}

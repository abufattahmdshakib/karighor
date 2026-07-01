"use client";

import React from "react";
import RatingsCard from "./RatingsCard";

export default function RatingsList({ reviews }) {
  if (reviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <p className="text-sm font-semibold">No reviews matching filter criteria</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 mt-4">
      {reviews.map((review) => (
        <RatingsCard key={review.id} review={review} />
      ))}
    </div>
  );
}

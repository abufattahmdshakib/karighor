"use client";

import React from "react";
import ProfileMenuItem from "./ProfileMenuItem";

export default function ProfileMenu({ options, onOptionClick }) {
  return (
    <div className="flex flex-col gap-3 mt-6">
      {options.map((opt) => (
        <ProfileMenuItem
          key={opt.name}
          option={opt}
          onClick={() => onOptionClick(opt.name)}
        />
      ))}
    </div>
  );
}

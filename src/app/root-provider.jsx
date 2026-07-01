"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/ui/Navbar/Navbar";

export default function RootWrapper({ children }) {
  const pathname = usePathname();

  const hideNavbar = pathname === "/login" || pathname === "/signup";

  // Register service worker for PWA installability
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => console.log("SW Scope:", reg.scope))
        .catch((err) => console.error("SW Registration Error:", err));
    }
  }, []);

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-white">
      {children}
      {!hideNavbar && <Navbar />}
    </div>
  );
}


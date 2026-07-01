"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "./data/navbarItems";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 border-t border-gray-100 bg-white pb-safe">
      <div className="flex h-20 items-center justify-around px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

          return (
            <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  isActive ? "bg-[#04112A] text-white" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <Icon size={20} />
              </div>

              <span
                className={`text-xs font-bold ${isActive ? "text-[#04112A]" : "text-gray-400"}`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/",       label: "Dashboard" },
  { href: "/orders", label: "Orders" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-56 min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <div className="px-6 py-5 border-b border-gray-700">
        <p className="font-bold text-lg">🎈 Admin</p>
        <p className="text-xs text-gray-400 mt-0.5">Balloon Shop</p>
      </div>
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
              ${pathname === item.href || (item.href === "/orders" && pathname.startsWith("/orders"))
                ? "bg-indigo-600 text-white"
                : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ROUTES } from "@/constants/routes";

interface NavbarProps {
  user?: {
    name?: string;
    email?: string;
  };
}

export const Navbar: React.FC<NavbarProps> = ({ user }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push(ROUTES.HOME);
      router.refresh();
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const navItems = [
    { name: "Dashboard", href: ROUTES.DASHBOARD },
    { name: "Books", href: ROUTES.BOOKS },
    { name: "Shelves", href: ROUTES.SHELVES },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#000]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href={ROUTES.DASHBOARD} className="group flex items-baseline gap-2">
          <span className="font-bold text-xl tracking-tight text-white group-hover:text-gray-300 transition-colors">
            ShelfSpace
          </span>
        </Link>

        <div className="flex items-center gap-6 sm:gap-8">
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== ROUTES.DASHBOARD && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`transition-all duration-200 hover:text-white relative py-1 ${
                    isActive
                      ? "text-white"
                      : "text-white/60"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {user?.name && (
            <div className="hidden lg:flex items-center gap-2 border-l border-white/10 pl-6 text-sm text-white/60">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-medium text-white">{user.name}</span>
            </div>
          )}

          <button
            disabled={isLoggingOut}
            onClick={handleLogout}
            className="text-sm font-medium text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            {isLoggingOut ? "Leaving..." : "Sign out"}
          </button>
        </div>
      </div>
    </header>
  );
};

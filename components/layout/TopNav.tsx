"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";

interface TopNavProps {
  user?: {
    name?: string;
    email?: string;
  };
}

export const TopNav: React.FC<TopNavProps> = ({ user }) => {
  const pathname = usePathname();
  const router = useRouter();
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
    { name: "Overview", href: ROUTES.DASHBOARD },
    { name: "Library", href: ROUTES.BOOKS },
    { name: "Collections", href: ROUTES.SHELVES },
  ];

  return (
    <>
      <header className="w-full border-b border-[#e8e2db]">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 flex items-center justify-between h-24">
        <Link href={ROUTES.DASHBOARD} className="flex items-center gap-2 group">
          <span className="font-editorial-italic text-3xl tracking-tight text-[#1a1a1a] transition-opacity group-hover:opacity-70">
            shelfspace.
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== ROUTES.DASHBOARD && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`font-serif text-sm tracking-wide transition-colors ${
                  isActive
                    ? "text-[#1a1a1a] border-b border-[#1a1a1a] pb-0.5"
                    : "text-gray-500 hover:text-[#1a1a1a]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-6">
          {user?.name && (
            <span className="font-serif text-sm text-gray-500 hidden sm:block">
              {user.name}
            </span>
          )}
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="font-serif text-sm text-gray-400 hover:text-[#1a1a1a] transition-colors"
          >
            {isLoggingOut ? "..." : "Sign out"}
          </button>
        </div>
      </div>
    </header>

    {/* Sticky Bottom Nav Bar for Mobile Devices */}
    <nav className="fixed bottom-0 left-0 right-0 bg-[#f5efea]/95 backdrop-blur-md border-t border-[#e8e2db]/80 h-16 flex items-center justify-around z-40 md:hidden px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.03)] font-serif">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href || (item.href !== ROUTES.DASHBOARD && pathname.startsWith(item.href));
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center flex-1 h-full font-serif text-xs tracking-wide transition-colors ${
              isActive ? "text-[#7D1920]" : "text-gray-400 hover:text-[#1a1a1a]"
            }`}
          >
            {item.name === "Overview" && (
              <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
              </svg>
            )}
            {item.name === "Library" && (
              <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            )}
            {item.name === "Collections" && (
              <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            )}
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
    </>
  );
};

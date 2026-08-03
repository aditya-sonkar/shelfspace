import React from "react";
import { headers } from "next/headers";
import { TopNav } from "@/components/layout/TopNav";
import { PageTransition } from "@/components/layout/PageTransition";
import { verifyToken } from "@/lib/jwt";

async function getUserFromCookies() {
  const reqHeaders = await headers();
  const cookieHeader = reqHeaders.get("cookie") || "";
  const match = cookieHeader.match(/token=([^;]+)/);
  if (match) {
    const token = match[1];
    return verifyToken(token);
  }
  return null;
}

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userPayload = await getUserFromCookies();

  return (
    <div className="min-h-screen bg-[#f5efea] text-[#1a1a1a] font-serif flex flex-col selection:bg-[#1a1a1a] selection:text-[#f5efea]">
      <TopNav user={userPayload ? { name: userPayload.name, email: userPayload.email } : undefined} />
      <main className="flex-1 w-full max-w-7xl mx-auto p-8 pb-24 md:pb-12 lg:p-12 font-serif">
        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  );
}

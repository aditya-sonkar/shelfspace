"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BookCard } from "@/components/books/BookCard";
import { BookFormModal } from "@/components/books/BookFormModal";
import { ShelfFormModal } from "@/components/shelves/ShelfFormModal";
import { ROUTES } from "@/constants/routes";

export default function DashboardPage() {
  const [data, setData] = useState<{
    stats: {
      totalBooks: number;
      reading: number;
      completed: number;
      wantToRead: number;
      shelfCount: number;
    };
    recentBooks: any[];
    user: { name: string; email: string };
  } | null>(null);

  const [shelves, setShelves] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isShelfModalOpen, setIsShelfModalOpen] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const [dashRes, shelfRes] = await Promise.all([
        fetch("/api/dashboard"),
        fetch("/api/shelves"),
      ]);

      if (dashRes.ok) {
        const dashData = await dashRes.json();
        setData(dashData);
      }

      if (shelfRes.ok) {
        const shelfData = await shelfRes.json();
        setShelves(shelfData.shelves || []);
      }
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const readingBooks = data?.recentBooks?.filter(b => b.status === 'reading') || [];
  const completedBooks = data?.recentBooks?.filter(b => b.status === 'completed') || [];

  return (
    <div className="space-y-12 mt-6">
      
      {/* Header Section */}
      <div className="flex flex-col gap-6 pb-8 border-b border-[#1a1a1a]/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#7D1920] font-semibold mb-1 block">Overview</span>
            <h1 className="text-5xl md:text-6xl font-serif font-light tracking-tight text-[#1a1a1a]">
              Discover
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsShelfModalOpen(true)} 
              className="px-5 py-2.5 border border-[#1a1a1a]/10 hover:border-[#1a1a1a] text-xs uppercase tracking-widest font-semibold text-gray-600 hover:text-[#1a1a1a] transition-all duration-300 cursor-pointer"
            >
              + Collection
            </button>
            <button 
              onClick={() => setIsBookModalOpen(true)} 
              className="px-5 py-2.5 bg-[#1a1a1a] text-[#f5efea] hover:bg-[#7D1920] text-xs uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer shadow-xs"
            >
              + Add Book
            </button>
          </div>
        </div>
        
        <div className="max-w-3xl bg-white/30 border border-[#1a1a1a]/5 p-6 md:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(125,25,32,0.08),transparent_70%)] pointer-events-none" />
          <p className="text-base md:text-lg text-gray-700 font-light tracking-wide leading-relaxed font-serif italic">
            "Welcome back, <span className="font-semibold not-italic text-[#1a1a1a]">{data?.user?.name || "User"}</span>. A curated view of your ongoing literary journey."
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="animate-pulse space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="h-32 bg-[#1a1a1a]/5" />
            <div className="h-32 bg-[#1a1a1a]/5" />
            <div className="h-32 bg-[#1a1a1a]/5" />
          </div>
          <div className="h-96 bg-[#1a1a1a]/5" />
        </div>
      ) : (
        <>
          {/* Editorial Metric Cards */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            <div className="group flex flex-col p-4 sm:p-8 border border-[#1a1a1a]/10 bg-white/40 transition-all duration-500 hover:bg-white hover:border-[#1a1a1a]/20 hover:shadow-md">
              <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest text-gray-400 mb-auto pb-2 sm:pb-4 font-semibold">Total Library</span>
              <span className="font-serif text-3xl sm:text-5xl font-normal text-[#1a1a1a] transition-transform duration-500 group-hover:scale-[1.03] inline-block origin-left">{data?.stats?.totalBooks || 0}</span>
            </div>
            <div className="group flex flex-col p-4 sm:p-8 border border-[#1a1a1a]/10 bg-white/40 transition-all duration-500 hover:bg-white hover:border-[#1a1a1a]/20 hover:shadow-md">
              <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest text-gray-400 mb-auto pb-2 sm:pb-4 font-semibold">Reading Now</span>
              <span className="font-serif text-3xl sm:text-5xl font-normal text-[#1a1a1a] transition-transform duration-500 group-hover:scale-[1.03] inline-block origin-left">{data?.stats?.reading || 0}</span>
            </div>
            <div className="group flex flex-col p-4 sm:p-8 border border-[#1a1a1a]/10 bg-white/40 transition-all duration-500 hover:bg-white hover:border-[#1a1a1a]/20 hover:shadow-md">
              <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest text-gray-400 mb-auto pb-2 sm:pb-4 font-semibold">Completed</span>
              <span className="font-serif text-3xl sm:text-5xl font-normal text-[#1a1a1a] transition-transform duration-500 group-hover:scale-[1.03] inline-block origin-left">{data?.stats?.completed || 0}</span>
            </div>
          </div>
            
          {/* Recently Added Collection */}
          <div className="pt-8 space-y-8 border-t border-[#1a1a1a]/10">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#7D1920] font-semibold mb-1 block">Chronicle</span>
                <h2 className="font-editorial-italic text-2xl text-[#1a1a1a]">
                  Recent Additions
                </h2>
              </div>
              <Link href={ROUTES.BOOKS} className="text-xs uppercase tracking-widest text-gray-500 hover:text-[#1a1a1a] transition-colors border-b border-gray-300 pb-0.5">
                View Index
              </Link>
            </div>
            
            {data?.recentBooks && data.recentBooks.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12">
                {data.recentBooks.map((book) => (
                  <BookCard key={book._id} book={book} />
                ))}
              </div>
            ) : (
              <div className="py-24 flex flex-col items-center justify-center text-center bg-white/20 border border-dashed border-[#1a1a1a]/10">
                <p className="text-gray-400 text-lg font-light mb-6 font-serif italic">Your library remains a blank page.</p>
                <button onClick={() => setIsBookModalOpen(true)} className="text-xs uppercase tracking-widest text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-1 hover:opacity-75 transition-opacity">
                  Add Your First Book
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Modals */}
      <BookFormModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        onSuccess={fetchDashboardData}
        shelves={shelves}
      />

      <ShelfFormModal
        isOpen={isShelfModalOpen}
        onClose={() => setIsShelfModalOpen(false)}
        onSuccess={fetchDashboardData}
      />
    </div>
  );
}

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
    <div className="space-y-16 mt-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1a1a1a] pb-6">
        <div>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#1a1a1a]">
            Discover
          </h1>
          <p className="text-lg md:text-xl text-gray-500 mt-4 max-w-lg font-light tracking-wide leading-relaxed">
            Welcome back, <span className="font-medium text-[#1a1a1a]">{data?.user?.name || "User"}</span>. A curated view of your ongoing literary journey.
          </p>
        </div>
        
        <div className="flex items-center gap-6 text-sm uppercase tracking-widest font-semibold pb-2">
          <button onClick={() => setIsShelfModalOpen(true)} className="text-gray-400 hover:text-[#1a1a1a] transition-colors border-b border-transparent hover:border-[#1a1a1a] pb-0.5">
            + Collection
          </button>
          <button onClick={() => setIsBookModalOpen(true)} className="text-[#1a1a1a] border-b border-[#1a1a1a] pb-0.5 hover:opacity-70 transition-opacity">
            + Add Book
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="animate-pulse space-y-12">
          <div className="h-px w-full bg-[#1a1a1a]/10" />
          <div className="flex gap-8">
            <div className="w-64 h-96 bg-[#1a1a1a]/5" />
            <div className="w-64 h-96 bg-[#1a1a1a]/5" />
          </div>
        </div>
      ) : (
        <>
          {/* Editorial Metric Bar */}
          <div className="flex flex-wrap gap-12 md:gap-24">
            <div>
              <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Total Library</span>
              <span className="font-serif text-5xl text-[#1a1a1a]">{data?.stats?.totalBooks || 0}</span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Reading Now</span>
              <span className="font-serif text-5xl text-[#1a1a1a]">{data?.stats?.reading || 0}</span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Completed</span>
              <span className="font-serif text-5xl text-[#1a1a1a]">{data?.stats?.completed || 0}</span>
            </div>
          </div>
            
          {/* Recently Added Collection */}
          <div className="pt-12 space-y-8 border-t border-[#1a1a1a]/10">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-serif text-[#1a1a1a]">
                Recent Additions
              </h2>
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
              <div className="py-24 flex flex-col items-center justify-center text-center">
                <p className="text-gray-400 text-lg font-light mb-6 font-serif italic">Your library remains a blank page.</p>
                <button onClick={() => setIsBookModalOpen(true)} className="text-sm uppercase tracking-widest text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-1">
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

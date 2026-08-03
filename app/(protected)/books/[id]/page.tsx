"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { BookFormModal } from "@/components/books/BookFormModal";
import { Modal } from "@/components/ui/Modal";
import { BOOK_STATUS_BADGE_VARIANTS, BookStatus } from "@/constants/book-status";
import { ROUTES } from "@/constants/routes";

export default function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [book, setBook] = useState<any>(null);
  const [shelves, setShelves] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  const fetchBookDetails = async () => {
    try {
      const [bookRes, shelfRes] = await Promise.all([
        fetch(`/api/books/${id}`),
        fetch("/api/shelves"),
      ]);

      if (!bookRes.ok) {
        throw new Error("Book not found");
      }

      const bookData = await bookRes.json();
      setBook(bookData.book);

      if (shelfRes.ok) {
        const shelfData = await shelfRes.json();
        setShelves(shelfData.shelves || []);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load book");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookDetails();
  }, [id]);

  const handleUpdateRating = async (newRating: number) => {
    if (!book) return;
    try {
      const res = await fetch(`/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: newRating }),
      });
      if (res.ok) {
        const updated = await res.json();
        setBook(updated.book);
      }
    } catch (err) {
      console.error("Failed to update rating", err);
    }
  };

  const handleUpdateStatus = async (newStatus: BookStatus) => {
    if (!book) return;
    try {
      const res = await fetch(`/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        const updated = await res.json();
        setBook(updated.book);
      }
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const handleDeleteBook = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/books/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.push(ROUTES.BOOKS);
        router.refresh();
      }
    } catch (err) {
      console.error("Failed to delete book", err);
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin border-2 border-[#111111] border-t-transparent" />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-gray-400 text-lg font-light mb-6 font-serif italic">Edition not found.</p>
        <Link href={ROUTES.BOOKS}>
          <button className="text-sm uppercase tracking-widest text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-1 hover:opacity-70">
            Back to Library
          </button>
        </Link>
      </div>
    );
  }

  const statusInfo = BOOK_STATUS_BADGE_VARIANTS[book.status as BookStatus] || {
    label: book.status,
    colorClass: "bg-white/90 text-[#1a1a1a]",
  };

  return (
    <div className="space-y-16 max-w-5xl mx-auto mt-8">
      <Link
        href={ROUTES.BOOKS}
        className="inline-flex items-center gap-2 font-serif text-base text-gray-400 hover:text-[#1a1a1a] transition-colors group"
      >
        <span className="transition-transform group-hover:-translate-x-1 duration-300">←</span>
        <span>Library</span>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-20">
        <div className="md:col-span-5">
          <div className="relative aspect-[2.8/4] w-full max-w-md overflow-hidden bg-[#1a1a1a]/5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.25)] group">
            {/* Book spine overlay */}
            <div className="absolute top-0 bottom-0 left-0 w-[5px] bg-black/20 z-10 pointer-events-none border-r border-white/20" />

            {book.coverImage && !imageError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={book.coverImage}
                alt={book.title}
                onError={() => setImageError(true)}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-8 text-center bg-[#e8e2db]">
                <span className="font-editorial-italic text-3xl leading-tight text-[#1a1a1a]">
                  {book.title}
                </span>
              </div>
            )}
            
            <div className="absolute top-4 left-4 z-20">
              <span className="inline-flex items-center px-3 py-1.5 bg-white/95 backdrop-blur-xs text-[10px] font-serif uppercase tracking-widest text-[#1a1a1a] shadow-xs">
                {statusInfo.label}
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col pt-8 md:pt-0">
          <div className="space-y-12">
            <div className="border-b border-[#1a1a1a]/10 pb-8">
              <h1 className="font-serif text-5xl sm:text-6xl text-[#1a1a1a] leading-tight mb-4">
                {book.title}
              </h1>
              <p className="font-serif text-base text-gray-400 mt-3 leading-relaxed">
                by <span className="font-editorial-italic text-2xl text-[#1a1a1a]">{book.author}</span>
              </p>
              
              <div className="mt-8 flex items-center gap-4 font-serif text-[10px] uppercase tracking-widest font-semibold">
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="px-5 py-2 border border-[#1a1a1a]/15 text-[#1a1a1a]/60 hover:text-[#1a1a1a] hover:border-[#1a1a1a] transition-all duration-300 cursor-pointer"
                >
                  Edit Details
                </button>
                <button
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="px-5 py-2 border border-red-700/20 text-red-700/60 hover:text-red-700 hover:border-red-700 transition-all duration-300 cursor-pointer"
                >
                  Delete Edition
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-start sm:items-center gap-3 sm:gap-0">
                <span className="sm:col-span-4 font-serif text-xs tracking-widest uppercase text-gray-400">
                  Status
                </span>
                <div className="sm:col-span-8 flex flex-wrap gap-2.5">
                  {(["want-to-read", "reading", "completed"] as BookStatus[]).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleUpdateStatus(st)}
                      className={`font-serif text-sm px-4 py-2 transition-colors ${
                        book.status === st
                          ? "bg-[#1a1a1a] text-[#f5efea]"
                          : "bg-transparent text-gray-400 border border-gray-200 hover:text-[#1a1a1a] hover:border-[#1a1a1a]"
                      }`}
                    >
                      {st === "want-to-read" ? "Want to Read" : st === "reading" ? "Reading" : "Completed"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 items-start sm:items-center gap-2 sm:gap-0">
                <span className="sm:col-span-4 font-serif text-xs tracking-widest uppercase text-gray-400">
                  Rating
                </span>
                <div className="sm:col-span-8">
                  <StarRating
                    value={book.rating}
                    onChange={handleUpdateRating}
                    size="md"
                  />
                </div>
              </div>

              {book.shelfId && (
                <div className="grid grid-cols-1 sm:grid-cols-12 items-start sm:items-center gap-2 sm:gap-0">
                  <span className="sm:col-span-4 font-serif text-xs tracking-widest uppercase text-gray-400">
                    Collection
                  </span>
                  <div className="sm:col-span-8 flex items-center gap-3">
                    <span
                      className="h-2 w-2"
                      style={{ backgroundColor: book.shelfId.color || "#1a1a1a" }}
                    />
                    <span className="font-serif text-sm text-[#1a1a1a]">{book.shelfId.name}</span>
                  </div>
                </div>
              )}

              {book.genre && (
                <div className="grid grid-cols-1 sm:grid-cols-12 items-start sm:items-center gap-2 sm:gap-0">
                  <span className="sm:col-span-4 font-serif text-xs tracking-widest uppercase text-gray-400">
                    Genre
                  </span>
                  <span className="sm:col-span-8 font-serif text-sm text-[#1a1a1a]">
                    {book.genre}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-8 border-t border-[#1a1a1a]/10">
              <span className="text-[10px] uppercase tracking-widest text-[#7D1920] block mb-4 font-semibold">
                Notes & Summary
              </span>
              <p className="font-serif text-sm text-[#1a1a1a]/70 leading-relaxed whitespace-pre-line font-light italic">
                {book.description || "No summary or personal notes recorded for this edition."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <BookFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={fetchBookDetails}
        initialData={book}
        shelves={shelves}
      />

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Book"
      >
        <p className="font-serif text-gray-500 font-light mb-6">
          Are you sure you want to delete &quot;{book.title}&quot;? This cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-6 font-serif text-sm uppercase tracking-widest font-semibold">
          <button 
            onClick={() => setIsDeleteModalOpen(false)}
            className="text-gray-400 hover:text-[#1a1a1a] transition-colors border-b border-transparent hover:border-[#1a1a1a] pb-0.5"
          >
            Cancel
          </button>
          <button 
            disabled={isDeleting} 
            onClick={handleDeleteBook}
            className="text-red-700 border-b border-red-700 pb-0.5 hover:opacity-70 transition-opacity"
          >
            {isDeleting ? "..." : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
}

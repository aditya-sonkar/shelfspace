"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BookCard } from "@/components/books/BookCard";
import { BookFormModal } from "@/components/books/BookFormModal";
import { ShelfFormModal } from "@/components/shelves/ShelfFormModal";
import { Modal } from "@/components/ui/Modal";
import { ROUTES } from "@/constants/routes";

export default function ShelfDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [shelf, setShelf] = useState<any>(null);
  const [books, setBooks] = useState<any[]>([]);
  const [allShelves, setAllShelves] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isEditShelfModalOpen, setIsEditShelfModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<any>(null);
  const [deletingBookId, setDeletingBookId] = useState<string | null>(null);
  const [isDeletingBook, setIsDeletingBook] = useState(false);

  const fetchShelfAndBooks = async () => {
    try {
      const [res, allShelvesRes] = await Promise.all([
        fetch(`/api/shelves/${id}/books`),
        fetch("/api/shelves"),
      ]);

      if (!res.ok) {
        throw new Error("Shelf not found");
      }

      const data = await res.json();
      setShelf(data.shelf);
      setBooks(data.books || []);

      if (allShelvesRes.ok) {
        const shelvesData = await allShelvesRes.json();
        setAllShelves(shelvesData.shelves || []);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load shelf");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchShelfAndBooks();
  }, [id]);

  const handleDeleteBook = async () => {
    if (!deletingBookId) return;
    setIsDeletingBook(true);
    try {
      const res = await fetch(`/api/books/${deletingBookId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setDeletingBookId(null);
        fetchShelfAndBooks();
      }
    } catch (err) {
      console.error("Failed to delete book", err);
    } finally {
      setIsDeletingBook(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin border-2 border-[#111111] border-t-transparent" />
      </div>
    );
  }

  if (error || !shelf) {
    return (
      <div className="flex flex-col items-center justify-center border border-[#7D1920] bg-[#7D1920]/10 p-12 text-center">
        <span className="font-editorial-italic text-3xl font-bold text-[#7D1920] mb-2">
          not found
        </span>
        <h2 className="font-serif-heading text-xl font-bold uppercase tracking-tight text-[#111111]">
          SHELF NOT FOUND
        </h2>
        <Link href={ROUTES.SHELVES} className="mt-6">
          <Button variant="outline">Back to Shelves</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10 mt-6 font-serif">
      <Link
        href={ROUTES.SHELVES}
        className="inline-flex items-center gap-2 font-serif text-sm text-gray-400 hover:text-[#1a1a1a] transition-colors group"
      >
        <span className="transition-transform group-hover:-translate-x-1 duration-300">←</span>
        <span>Collections</span>
      </Link>

      {/* Collection Header Banner */}
      <div className="relative bg-white/40 border border-[#1a1a1a]/10 p-6 sm:p-10 overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: shelf.color || "#7D1920" }}
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-2">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span
                className="w-3 h-3 rounded-full shrink-0 shadow-xs"
                style={{ backgroundColor: shelf.color || "#7D1920" }}
              />
              <span className="text-[10px] uppercase tracking-widest text-[#7D1920] font-semibold">
                Collection Archive
              </span>
            </div>
            <h1 className="font-serif font-light text-4xl sm:text-5xl tracking-tight text-[#1a1a1a]">
              {shelf.name}
            </h1>
            <p className="mt-3 font-serif text-sm text-gray-500 font-light max-w-xl leading-relaxed">
              {shelf.description || "No description recorded for this collection."}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={() => setIsEditShelfModalOpen(true)}
              className="px-4 py-2 border border-[#1a1a1a]/15 text-xs uppercase tracking-widest font-semibold text-gray-600 hover:text-[#1a1a1a] hover:border-[#1a1a1a] transition-all duration-300 cursor-pointer"
            >
              Edit Collection
            </button>
            <button
              onClick={() => {
                setEditingBook(null);
                setIsBookModalOpen(true);
              }}
              className="px-5 py-2.5 bg-[#1a1a1a] text-[#f5efea] hover:bg-[#7D1920] text-xs uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer shadow-xs"
            >
              + Add Book
            </button>
          </div>
        </div>
      </div>

      {/* Shelf Contents */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between pb-4 border-b border-[#1a1a1a]/10">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#7D1920] font-semibold block mb-0.5">Contents</span>
            <h2 className="font-editorial-italic text-2xl text-[#1a1a1a]">
              Collection Editions
            </h2>
          </div>
          <span className="font-serif text-xs text-gray-400 tabular-nums font-medium">
            {books.length} {books.length === 1 ? "Edition" : "Editions"}
          </span>
        </div>

        {books.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 flex flex-col items-center justify-center text-center bg-white/20 border border-dashed border-[#1a1a1a]/10">
            <p className="text-gray-400 text-lg font-light mb-6 font-serif italic">
              This collection contains no editions yet.
            </p>
            <button
              onClick={() => {
                setEditingBook(null);
                setIsBookModalOpen(true);
              }}
              className="text-xs uppercase tracking-widest text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-1 hover:opacity-75 transition-opacity"
            >
              Add First Book Here
            </button>
          </div>
        )}
      </div>

      <BookFormModal
        isOpen={isBookModalOpen}
        onClose={() => {
          setIsBookModalOpen(false);
          setEditingBook(null);
        }}
        onSuccess={fetchShelfAndBooks}
        initialData={editingBook || { shelfId: shelf._id }}
        shelves={allShelves}
      />

      <ShelfFormModal
        isOpen={isEditShelfModalOpen}
        onClose={() => setIsEditShelfModalOpen(false)}
        onSuccess={fetchShelfAndBooks}
        initialData={shelf}
      />

      <Modal
        isOpen={!!deletingBookId}
        onClose={() => setDeletingBookId(null)}
        title="Delete Book"
      >
        <p className="font-mono text-xs text-[#111111]">
          ARE YOU SURE YOU WANT TO DELETE THIS BOOK?
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <Button variant="outline" onClick={() => setDeletingBookId(null)}>
            Cancel
          </Button>
          <Button variant="danger" isLoading={isDeletingBook} onClick={handleDeleteBook}>
            Delete Book
          </Button>
        </div>
      </Modal>
    </div>
  );
}

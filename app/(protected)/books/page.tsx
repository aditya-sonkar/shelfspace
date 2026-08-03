"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { BookCard } from "@/components/books/BookCard";
import { BookFormModal } from "@/components/books/BookFormModal";
import { Modal } from "@/components/ui/Modal";
import { BOOK_STATUS_OPTIONS } from "@/constants/book-status";

export default function BooksPage() {
  const [books, setBooks] = useState<any[]>([]);
  const [shelves, setShelves] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [shelfId, setShelfId] = useState("");
  const [sort, setSort] = useState("newest");

  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<any>(null);
  const [deletingBookId, setDeletingBookId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchShelves = async () => {
    try {
      const res = await fetch("/api/shelves");
      if (res.ok) {
        const data = await res.json();
        setShelves(data.shelves || []);
      }
    } catch (err) {
      console.error("Failed to fetch shelves", err);
    }
  };

  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (status) params.set("status", status);
      if (shelfId) params.set("shelfId", shelfId);
      if (sort) params.set("sort", sort);

      const res = await fetch(`/api/books?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setBooks(data.books || []);
      }
    } catch (err) {
      console.error("Failed to fetch books", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, status, shelfId, sort]);

  useEffect(() => {
    fetchShelves();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchBooks();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchBooks]);

  const handleEditBook = (book: any) => {
    setEditingBook(book);
    setIsBookModalOpen(true);
  };

  const handleDeleteBook = async () => {
    if (!deletingBookId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/books/${deletingBookId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setDeletingBookId(null);
        fetchBooks();
      }
    } catch (err) {
      console.error("Failed to delete book", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const statusFilterOptions = [
    { label: "All Statuses", value: "" },
    ...BOOK_STATUS_OPTIONS.map((s) => ({ label: s.label, value: s.value })),
  ];

  const shelfFilterOptions = [
    { label: "All Collections", value: "" },
    { label: "Unassigned", value: "none" },
    ...shelves.map((s) => ({ label: s.name, value: s._id })),
  ];

  const sortFilterOptions = [
    { label: "Sort: Newest", value: "newest" },
    { label: "Sort: Oldest", value: "oldest" },
  ];

  return (
    <div className="space-y-12 mt-6">
      {/* Header */}
      <div className="flex flex-col gap-6 pb-8 border-b border-[#1a1a1a]/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#7D1920] font-semibold mb-1 block">Index</span>
            <h1 className="text-5xl md:text-6xl font-serif font-light tracking-tight text-[#1a1a1a]">
              Library
            </h1>
          </div>
          <button
            onClick={() => {
              setEditingBook(null);
              setIsBookModalOpen(true);
            }}
            className="self-start md:self-auto px-5 py-2.5 bg-[#1a1a1a] text-[#f5efea] hover:bg-[#7D1920] text-xs uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer"
          >
            + Add Book
          </button>
        </div>

        {/* Filter Bar Toolbar */}
        <div className="w-full bg-white/40 border border-[#1a1a1a]/10 p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 items-center">
          <div className="md:col-span-4">
            <Input
              placeholder="Search title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent border-0 border-b border-[#1a1a1a]/20 focus:border-[#1a1a1a] px-1 py-1.5 font-serif text-sm text-[#1a1a1a]"
            />
          </div>
          <div className="md:col-span-3">
            <Select
              options={statusFilterOptions}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bg-transparent border-0 border-b border-[#1a1a1a]/20 focus:border-[#1a1a1a] px-1 py-1.5 font-serif text-sm text-[#1a1a1a]"
            />
          </div>
          <div className="md:col-span-3">
            <Select
              options={shelfFilterOptions}
              value={shelfId}
              onChange={(e) => setShelfId(e.target.value)}
              className="bg-transparent border-0 border-b border-[#1a1a1a]/20 focus:border-[#1a1a1a] px-1 py-1.5 font-serif text-sm text-[#1a1a1a]"
            />
          </div>
          <div className="md:col-span-2">
            <Select
              options={sortFilterOptions}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent border-0 border-b border-[#1a1a1a]/20 focus:border-[#1a1a1a] px-1 py-1.5 font-serif text-sm text-[#1a1a1a]"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="animate-pulse grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-full aspect-[2.8/4] bg-[#1a1a1a]/5" />
          ))}
        </div>
      ) : books.length > 0 ? (
        <>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold -mt-4">
            {books.length} {books.length === 1 ? "Edition" : "Editions"}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12">
            {books.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        </>
      ) : (
        <div className="py-24 flex flex-col items-center justify-center text-center bg-white/20 border border-dashed border-[#1a1a1a]/10">
          <p className="text-gray-400 text-lg font-light mb-6 font-serif italic">
            {search || status || shelfId
              ? "No editions found matching your criteria."
              : "Your library is currently empty."}
          </p>
          {(search || status || shelfId) && (
            <button
              onClick={() => { setSearch(""); setStatus(""); setShelfId(""); }}
              className="text-xs uppercase tracking-widest text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-1 hover:opacity-70 transition-opacity"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      <BookFormModal
        isOpen={isBookModalOpen}
        onClose={() => {
          setIsBookModalOpen(false);
          setEditingBook(null);
        }}
        onSuccess={fetchBooks}
        initialData={editingBook}
        shelves={shelves}
      />

      <Modal
        isOpen={!!deletingBookId}
        onClose={() => setDeletingBookId(null)}
        title="Delete Book"
      >
        <p className="text-gray-500 font-light mb-6">
          Are you sure you want to delete this edition? This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-6 text-sm uppercase tracking-widest font-semibold">
          <button 
            onClick={() => setDeletingBookId(null)}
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

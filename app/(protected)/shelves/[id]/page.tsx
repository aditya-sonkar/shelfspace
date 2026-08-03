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
    <div className="space-y-6">
      <Link
        href={ROUTES.SHELVES}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#6C6C6C] hover:text-[#111111] transition-colors"
      >
        ← Return to Shelves
      </Link>

      <div className="relative border border-[#111111] bg-[#ECE9E4] p-6 sm:p-8">
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: shelf.color || "#7D1920" }}
        />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-2">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="h-3.5 w-3.5 rounded-full border border-[#111111]"
                style={{ backgroundColor: shelf.color || "#7D1920" }}
              />
              <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#111111]">
                {shelf.name}
              </h1>
            </div>
            <p className="mt-2 font-mono text-xs text-[#6C6C6C]">
              {shelf.description || "No description provided for this shelf."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditShelfModalOpen(true)}
            >
              Edit Shelf
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setEditingBook(null);
                setIsBookModalOpen(true);
              }}
            >
              + Add Book Here
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#D8D4CD] pb-2">
          <span className="font-editorial-italic text-xl font-bold text-[#7D1920]">
            shelf contents
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#111111] font-bold">
            {books.length} {books.length === 1 ? "EDITION" : "EDITIONS"}
          </span>
        </div>

        {books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onEdit={(b) => {
                  setEditingBook(b);
                  setIsBookModalOpen(true);
                }}
                onDelete={(bId) => setDeletingBookId(bId)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center border border-dashed border-[#111111] bg-[#ECE9E4] p-12 text-center">
            <span className="font-editorial-italic text-3xl font-bold text-[#7D1920] mb-2">
              empty shelf
            </span>
            <h3 className="font-serif-heading text-xl font-bold uppercase tracking-tight text-[#111111]">
              THIS SHELF HAS NO BOOKS
            </h3>
            <p className="mt-2 font-mono text-xs text-[#6C6C6C] max-w-sm">
              Add books directly to this shelf when adding or editing a book entry.
            </p>
            <Button
              className="mt-6"
              onClick={() => {
                setEditingBook(null);
                setIsBookModalOpen(true);
              }}
            >
              + Add Book to Shelf
            </Button>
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

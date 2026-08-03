"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ShelfCard } from "@/components/shelves/ShelfCard";
import { ShelfFormModal } from "@/components/shelves/ShelfFormModal";
import { Modal } from "@/components/ui/Modal";

export default function ShelvesPage() {
  const [shelves, setShelves] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isShelfModalOpen, setIsShelfModalOpen] = useState(false);
  const [editingShelf, setEditingShelf] = useState<any>(null);
  const [deletingShelfId, setDeletingShelfId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchShelves = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/shelves");
      if (res.ok) {
        const data = await res.json();
        setShelves(data.shelves || []);
      }
    } catch (err) {
      console.error("Failed to fetch shelves", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchShelves();
  }, []);

  const handleEditShelf = (shelf: any) => {
    setEditingShelf(shelf);
    setIsShelfModalOpen(true);
  };

  const handleDeleteShelf = async () => {
    if (!deletingShelfId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/shelves/${deletingShelfId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setDeletingShelfId(null);
        fetchShelves();
      }
    } catch (err) {
      console.error("Failed to delete shelf", err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-12 mt-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#1a1a1a]/10">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#7D1920] font-semibold mb-1 block">Archive</span>
          <h1 className="text-5xl md:text-6xl font-serif font-light tracking-tight text-[#1a1a1a]">
            Collections
          </h1>
        </div>
        <button
          onClick={() => {
            setEditingShelf(null);
            setIsShelfModalOpen(true);
          }}
          className="self-start md:self-auto px-5 py-2.5 bg-[#1a1a1a] text-[#f5efea] hover:bg-[#7D1920] text-xs uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer"
        >
          + Create Collection
        </button>
      </div>

      {isLoading ? (
        <div className="animate-pulse grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-full h-48 bg-[#1a1a1a]/5" />
          ))}
        </div>
      ) : shelves.length > 0 ? (
        <>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold -mt-4">
            {shelves.length} {shelves.length === 1 ? "Collection" : "Collections"}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {shelves.map((shelf) => (
              <ShelfCard
                key={shelf._id}
                shelf={shelf}
                onEdit={handleEditShelf}
                onDelete={(id) => setDeletingShelfId(id)}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="py-24 flex flex-col items-center justify-center text-center bg-white/20 border border-dashed border-[#1a1a1a]/10">
          <p className="text-gray-400 text-lg font-light mb-6 font-serif italic">No collections have been created yet.</p>
          <button
            onClick={() => { setEditingShelf(null); setIsShelfModalOpen(true); }}
            className="text-xs uppercase tracking-widest text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-1 hover:opacity-70 transition-opacity"
          >
            + Create First Collection
          </button>
        </div>
      )}

      <ShelfFormModal
        isOpen={isShelfModalOpen}
        onClose={() => {
          setIsShelfModalOpen(false);
          setEditingShelf(null);
        }}
        onSuccess={fetchShelves}
        initialData={editingShelf}
      />

      <Modal
        isOpen={!!deletingShelfId}
        onClose={() => setDeletingShelfId(null)}
        title="Delete Collection"
      >
        <p className="text-gray-500 font-light mb-6">
          Are you sure you want to delete this collection? Books inside will remain unassigned.
        </p>
        <div className="flex items-center justify-end gap-6 text-sm uppercase tracking-widest font-semibold">
          <button 
            onClick={() => setDeletingShelfId(null)}
            className="text-gray-400 hover:text-[#1a1a1a] transition-colors border-b border-transparent hover:border-[#1a1a1a] pb-0.5"
          >
            Cancel
          </button>
          <button 
            disabled={isDeleting} 
            onClick={handleDeleteShelf}
            className="text-red-700 border-b border-red-700 pb-0.5 hover:opacity-70 transition-opacity"
          >
            {isDeleting ? "..." : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
}

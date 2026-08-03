"use client";

import React from "react";
import Link from "next/link";

export interface ShelfCardProps {
  shelf: {
    _id: string;
    name: string;
    description?: string;
    color: string;
    bookCount?: number;
  };
  onEdit?: (shelf: any) => void;
  onDelete?: (id: string) => void;
}

export const ShelfCard: React.FC<ShelfCardProps> = ({
  shelf,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden bg-white p-8 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md">
      <div
        className="absolute top-0 left-0 right-0 h-1.5 opacity-80"
        style={{ backgroundColor: shelf.color || "#1a1a1a" }}
      />

      <div>
        <div className="flex items-start justify-between gap-3 pt-2">
          <Link
            href={`/shelves/${shelf._id}`}
            className="group-hover:opacity-70 transition-opacity"
          >
            <h3 className="font-serif text-3xl text-[#1a1a1a] line-clamp-1">
              {shelf.name}
            </h3>
          </Link>
          <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-2">
            {shelf.bookCount || 0} {shelf.bookCount === 1 ? "BOOK" : "BOOKS"}
          </span>
        </div>

        <p className="mt-4 text-sm text-gray-500 font-light line-clamp-2 min-h-[40px] leading-relaxed">
          {shelf.description || "No description provided."}
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#1a1a1a]/10 pt-4 text-xs uppercase tracking-widest font-semibold">
        <Link
          href={`/shelves/${shelf._id}`}
          className="text-gray-400 hover:text-[#1a1a1a] transition-colors"
        >
          Explore Collection
        </Link>
        <div className="flex items-center gap-4">
          {onEdit && (
            <button
              onClick={() => onEdit(shelf)}
              className="text-gray-400 hover:text-[#1a1a1a] transition-colors border-b border-transparent hover:border-[#1a1a1a] pb-0.5"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(shelf._id)}
              className="text-red-700 hover:opacity-70 transition-opacity border-b border-red-700 pb-0.5"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

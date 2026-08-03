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
    <div className="group relative flex flex-col justify-between overflow-hidden bg-white/80 backdrop-blur-xs border border-[#1a1a1a]/10 p-7 transition-all duration-300 hover:bg-white hover:border-[#1a1a1a]/20 hover:shadow-lg hover:-translate-y-1">
      {/* Top bar with color dot indicator and book count tag */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: shelf.color || "#7D1920" }}
            />
            <span className="font-serif text-[10px] uppercase tracking-widest text-[#7D1920] font-medium">
              Collection
            </span>
          </div>

          <span className="font-serif text-xs text-[#1a1a1a]/60 bg-[#1a1a1a]/5 px-2.5 py-0.5 rounded-full tabular-nums">
            {shelf.bookCount || 0} {shelf.bookCount === 1 ? "edition" : "editions"}
          </span>
        </div>

        <Link href={`/shelves/${shelf._id}`} className="block group/title">
          <h3 className="font-editorial-italic text-3xl text-[#1a1a1a] leading-tight line-clamp-1 group-hover/title:text-[#7D1920] transition-colors">
            {shelf.name}
          </h3>
        </Link>

        <p className="mt-3 font-serif text-sm text-gray-500 font-light line-clamp-2 min-h-[42px] leading-relaxed">
          {shelf.description || "No description recorded for this collection."}
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#1a1a1a]/10 pt-4 font-serif">
        <Link
          href={`/shelves/${shelf._id}`}
          className="inline-flex items-center gap-1.5 font-serif text-xs uppercase tracking-widest text-[#1a1a1a] font-medium group/link"
        >
          <span>Explore</span>
          <span className="transition-transform group-hover/link:translate-x-1 duration-300">→</span>
        </Link>

        <div className="flex items-center gap-3 font-serif text-[11px] uppercase tracking-widest font-semibold">
          {onEdit && (
            <button
              onClick={() => onEdit(shelf)}
              className="px-3 py-1 border border-[#1a1a1a]/15 text-gray-600 hover:text-[#1a1a1a] hover:border-[#1a1a1a] transition-all duration-300 cursor-pointer"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(shelf._id)}
              className="px-3 py-1 border border-red-700/20 text-red-700/70 hover:text-red-700 hover:border-red-700 transition-all duration-300 cursor-pointer"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

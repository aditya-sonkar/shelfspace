"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookStatus, BOOK_STATUS_BADGE_VARIANTS } from "@/constants/book-status";
import { StarRating } from "@/components/ui/StarRating";

export interface BookCardProps {
  book: {
    _id: string;
    title: string;
    author: string;
    genre?: string;
    description?: string;
    status: BookStatus;
    rating: number;
    coverImage?: string;
  };
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const [imageError, setImageError] = useState(false);
  const statusInfo = BOOK_STATUS_BADGE_VARIANTS[book.status] || {
    label: book.status,
    colorClass: "bg-gray-100 text-gray-800",
  };

  const fallbackColors = [
    "bg-[#e8e2db] text-[#1a1a1a]",
    "bg-[#1a1a1a] text-[#f5efea]",
    "bg-[#d4cfc7] text-[#1a1a1a]",
    "bg-[#2d2d2d] text-[#f5efea]",
  ];
  const colorIndex = book.title.length % fallbackColors.length;
  const bgClass = fallbackColors[colorIndex];

  return (
    <Link href={`/books/${book._id}`} className="group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-[2.8/4] w-full bg-gray-100 overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
        {book.coverImage && !imageError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={book.coverImage}
            alt={book.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className={`w-full h-full ${bgClass} p-6 flex flex-col justify-center items-center text-center`}>
            <span className="font-serif italic font-bold text-lg leading-tight opacity-90">{book.title}</span>
          </div>
        )}
        
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2 py-1 bg-white/90 backdrop-blur-sm text-[9px] font-semibold uppercase tracking-widest text-[#1a1a1a] shadow-sm">
            {statusInfo.label}
          </span>
        </div>
      </div>
      
      <div className="pt-4 flex flex-col">
        <h3 className="font-serif font-bold text-lg text-[#1a1a1a] line-clamp-1 group-hover:text-gray-500 transition-colors">
          {book.title}
        </h3>
        <p className="text-xs uppercase tracking-widest text-gray-500 mt-1 line-clamp-1">
          {book.author}
        </p>
      </div>
    </Link>
  );
};

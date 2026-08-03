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
    <Link href={`/books/${book._id}`} className="group flex flex-col transition-all duration-500 hover:-translate-y-1.5">
      <div className="relative aspect-[2.8/4] w-full bg-gray-100 overflow-hidden shadow-[0_8px_25px_-8px_rgba(0,0,0,0.12)] group-hover:shadow-[0_20px_35px_-10px_rgba(0,0,0,0.22)] transition-all duration-500">
        {/* Book spine overlay */}
        <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-black/15 z-10 pointer-events-none border-r border-white/20" />
        
        {book.coverImage && !imageError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={book.coverImage}
            alt={book.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className={`w-full h-full ${bgClass} p-6 flex flex-col justify-center items-center text-center relative`}>
            <span className="font-editorial-italic text-xl leading-snug opacity-95">{book.title}</span>
            <span className="font-serif text-xs opacity-60 mt-2 font-light">by {book.author}</span>
          </div>
        )}
        
        <div className="absolute top-3 left-4 z-20">
          <span className="inline-flex items-center px-2.5 py-1 bg-white/95 backdrop-blur-xs text-[9px] font-serif uppercase tracking-widest text-[#1a1a1a] shadow-xs">
            {statusInfo.label}
          </span>
        </div>
      </div>
      
      <div className="pt-3.5 flex flex-col">
        <h3 className="font-editorial-italic text-xl text-[#1a1a1a] line-clamp-1 group-hover:text-[#7D1920] transition-colors">
          {book.title}
        </h3>
        <p className="font-serif text-xs tracking-wide text-gray-500 mt-0.5 line-clamp-1">
          {book.author}
        </p>
        
        {book.rating > 0 && (
          <div className="mt-1.5">
            <StarRating value={book.rating} readonly size="sm" />
          </div>
        )}
      </div>
    </Link>
  );
};

"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { BOOK_STATUS_OPTIONS, BookStatus } from "@/constants/book-status";
import { BookSchema } from "@/lib/validations/book";

interface ShelfOption {
  _id: string;
  name: string;
}

interface BookFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData?: any;
  shelves?: ShelfOption[];
}

export const BookFormModal: React.FC<BookFormModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialData,
  shelves = [],
}) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    description: "",
    status: "want-to-read" as BookStatus,
    rating: 0,
    coverImage: "",
    shelfId: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        author: initialData.author || "",
        genre: initialData.genre || "",
        description: initialData.description || "",
        status: initialData.status || "want-to-read",
        rating: initialData.rating || 0,
        coverImage: initialData.coverImage || "",
        shelfId: initialData.shelfId?._id || initialData.shelfId || "",
      });
    } else {
      setFormData({
        title: "",
        author: "",
        genre: "",
        description: "",
        status: "want-to-read",
        rating: 0,
        coverImage: "",
        shelfId: "",
      });
    }
    setErrors({});
    setApiError("");
  }, [initialData, isOpen]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    const payload = {
      ...formData,
      shelfId: formData.shelfId ? formData.shelfId : null,
    };

    const validation = BookSchema.safeParse(payload);
    if (!validation.success) {
      const formattedErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          formattedErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(formattedErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const url = initialData ? `/api/books/${initialData._id}` : "/api/books";
      const method = initialData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to save book");
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setApiError(err.message || "An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const shelfSelectOptions = [
    { label: "Unassigned", value: "" },
    ...shelves.map((s) => ({ label: s.name, value: s._id })),
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? "Edit Edition" : "Add New Edition"}
    >
      <form onSubmit={handleSubmit} className="space-y-6 font-serif">
        {apiError && (
          <div className="border-l-2 border-red-700 bg-red-50 p-4 text-sm text-red-700 font-medium">
            {apiError}
          </div>
        )}

        <Input
          label="Book Title"
          placeholder="e.g. Atomic Habits"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
          error={errors.title}
        />

        <Input
          label="Author"
          placeholder="e.g. James Clear"
          value={formData.author}
          onChange={(e) => handleChange("author", e.target.value)}
          error={errors.author}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Genre (Optional)"
            placeholder="e.g. Self-Help"
            value={formData.genre}
            onChange={(e) => handleChange("genre", e.target.value)}
          />

          <Select
            label="Reading Status"
            options={BOOK_STATUS_OPTIONS.map((s) => ({
              label: s.label,
              value: s.value,
            }))}
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Assign Collection"
            options={shelfSelectOptions}
            value={formData.shelfId}
            onChange={(e) => handleChange("shelfId", e.target.value)}
          />

          <div>
            <label className="block text-[10px] font-serif font-semibold uppercase tracking-widest text-gray-500 mb-2">
              Star Rating
            </label>
            <div className="pt-1">
              <StarRating
                value={formData.rating}
                onChange={(r) => handleChange("rating", r)}
                size="md"
              />
            </div>
          </div>
        </div>

        <Input
          label="Cover Image URL (Optional)"
          placeholder="https://images.unsplash.com/photo-..."
          value={formData.coverImage}
          onChange={(e) => handleChange("coverImage", e.target.value)}
          error={errors.coverImage}
        />

        <div>
          <label className="block text-[10px] font-serif font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Summary / Notes (Optional)
          </label>
          <textarea
            rows={3}
            className="w-full bg-transparent border-b-2 px-0 py-2.5 text-sm font-serif text-[#1a1a1a] placeholder-gray-400 transition-colors focus:outline-none rounded-none border-[#1a1a1a]/20 focus:border-[#1a1a1a]"
            placeholder="Brief summary or personal notes..."
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-4 pt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 font-serif text-xs uppercase tracking-widest text-gray-400 hover:text-[#1a1a1a] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-[#1a1a1a] text-[#f5efea] hover:bg-[#7D1920] font-serif text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-xs cursor-pointer"
          >
            {isSubmitting ? "..." : initialData ? "Save Changes" : "Add Edition"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { SHELF_COLOR_OPTIONS } from "@/constants/shelf-colors";
import { ShelfSchema } from "@/lib/validations/shelf";

interface ShelfFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData?: any;
}

export const ShelfFormModal: React.FC<ShelfFormModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialData,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "#7D1920",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        description: initialData.description || "",
        color: initialData.color || "#7D1920",
      });
    } else {
      setFormData({
        name: "",
        description: "",
        color: "#7D1920",
      });
    }
    setErrors({});
    setApiError("");
  }, [initialData, isOpen]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    const validation = ShelfSchema.safeParse(formData);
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
      const url = initialData
        ? `/api/shelves/${initialData._id}`
        : "/api/shelves";
      const method = initialData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to save shelf");
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setApiError(err.message || "An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? "EDIT SHELF" : "CREATE NEW SHELF"}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {apiError && (
          <div className="border-l-2 border-red-700 bg-red-50 p-4 text-sm text-red-700 font-medium">
            {apiError}
          </div>
        )}

        <Input
          label="Shelf Name"
          placeholder="e.g. Classics, Sci-Fi, Work Reads"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          error={errors.name}
        />

        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Description (Optional)
          </label>
          <textarea
            rows={2}
            className="w-full bg-transparent border-b-2 px-0 py-2.5 text-sm text-[#1a1a1a] placeholder-gray-400 transition-colors focus:outline-none rounded-none border-[#1a1a1a]/20 focus:border-[#1a1a1a]"
            placeholder="What kind of books belong on this shelf?"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Accent Color Tag
          </label>
          <div className="flex flex-wrap gap-3">
            {SHELF_COLOR_OPTIONS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => handleChange("color", c.hex)}
                className={`flex items-center gap-2 border px-3 py-1.5 transition-all cursor-pointer ${
                  formData.color === c.hex
                    ? "border-[#1a1a1a] bg-white shadow-sm"
                    : "border-[#1a1a1a]/20 bg-transparent text-gray-500 hover:border-[#1a1a1a]"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/20"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#1a1a1a]">{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 pt-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? "Save Changes" : "Create Shelf"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

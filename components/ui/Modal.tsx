import React, { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-[#111111]/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg bg-[#fcfbf9] p-8 sm:p-10 shadow-2xl rounded-2xl flex flex-col max-h-[85vh] border border-[#1a1a1a]/5 font-serif">
        <div className="flex items-center justify-between border-b border-[#1a1a1a]/10 pb-6 shrink-0">
          {title && (
            <h3 className="font-serif text-3xl font-light text-[#1a1a1a] tracking-tight">
              {title}
            </h3>
          )}
          <button
            onClick={onClose}
            className="p-1 text-[#6C6C6C] hover:text-[#111111] transition-colors cursor-pointer rounded-full hover:bg-black/5"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="mt-6 overflow-y-auto pr-2 flex-1 scrollbar-thin font-serif">
          {children}
        </div>
      </div>
    </div>
  );
};

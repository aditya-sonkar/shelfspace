import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  icon,
  className = "",
  disabled,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-semibold uppercase tracking-widest transition-all duration-300 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer";

  const sizeClasses = {
    sm: "px-4 py-2 text-[10px] gap-2",
    md: "px-6 py-3 text-[11px] gap-2",
    lg: "px-8 py-4 text-xs gap-3",
  };

  const variantClasses = {
    primary:
      "bg-[#1a1a1a] text-white hover:opacity-80 shadow-sm",
    secondary:
      "bg-transparent text-[#1a1a1a] border border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white",
    outline:
      "bg-transparent text-[#1a1a1a] border-b border-[#1a1a1a] hover:opacity-70 px-0 py-1 font-bold",
    ghost:
      "bg-transparent text-gray-500 hover:text-[#1a1a1a]",
    danger:
      "bg-red-700 text-white hover:opacity-80 shadow-sm",
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin h-3.5 w-3.5 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      <span>{children}</span>
    </button>
  );
};

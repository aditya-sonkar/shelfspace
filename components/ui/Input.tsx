import React, { InputHTMLAttributes, forwardRef, useState } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  theme?: "light" | "dark";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, icon, className = "", id, theme = "light", type, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    const isPasswordType = type === "password";
    const actualType = isPasswordType ? (showPassword ? "text" : "password") : type;

    const isDark = theme === "dark";
    const textColor = isDark ? "text-white" : "text-[#1a1a1a]";
    const placeholderColor = isDark ? "placeholder-white/40" : "placeholder-gray-400";
    const labelColor = isDark ? "text-white/60" : "text-gray-500";
    const borderColor = error
      ? "border-red-700 focus:border-red-700"
      : isDark
      ? "border-white/20 focus:border-white"
      : "border-[#1a1a1a]/20 focus:border-[#1a1a1a]";

    return (
      <div className="w-full space-y-1">
        {label && (
          <label
            htmlFor={inputId}
            className={`block text-[10px] font-semibold uppercase tracking-widest ${labelColor} mb-2`}
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 ${isDark ? "text-white/40" : "text-[#6C6C6C]"}`}>
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            type={actualType}
            className={`w-full bg-transparent border-b-2 px-0 py-2.5 text-sm ${textColor} ${placeholderColor} transition-colors focus:outline-none rounded-none ${
              icon ? "pl-9" : ""
            } ${
              isPasswordType ? "pr-8" : ""
            } ${borderColor} ${className}`}
            {...props}
          />
          {isPasswordType && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute inset-y-0 right-0 flex items-center pr-1 text-sm focus:outline-none ${isDark ? "text-white/60 hover:text-white" : "text-[#6C6C6C] hover:text-[#1a1a1a]"}`}
            >
              {showPassword ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          )}
        </div>
        {error && <p className="font-mono text-[11px] text-[#7D1920]">{error}</p>}
        {helperText && !error && <p className={`font-mono text-[11px] ${isDark ? "text-white/40" : "text-[#6C6C6C]"}`}>{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

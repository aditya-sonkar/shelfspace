"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { RegisterSchema } from "@/lib/validations/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    const validation = RegisterSchema.safeParse(formData);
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

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to register account");
      }

      router.push(ROUTES.DASHBOARD);
      router.refresh();
    } catch (err: any) {
      setApiError(err.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex text-white selection:bg-[#7D1920] selection:text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2600&auto=format&fit=crop')`,
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" />

      {/* Main Content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center px-6 py-12 lg:px-8 hero-fade-in">
        
        <div className="w-full max-w-md bg-[#1C1C2E]/80 backdrop-blur-md p-10 rounded-2xl border border-white/10 shadow-2xl">
          
          <div className="text-center mb-10">
            <Link href={ROUTES.HOME} className="inline-flex items-center gap-2 group mb-6">
              <span className="font-editorial-italic text-4xl tracking-tight text-white/90 group-hover:text-white transition-colors">
                shelfspace.
              </span>
            </Link>
            <h2 className="font-serif-heading text-3xl font-light tracking-tight text-white">
              Create Account
            </h2>
            <p className="mt-2 font-serif text-sm text-white/60">
              Start curating your personal reading sanctuary.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {apiError && (
              <div className="border border-[#7D1920]/50 bg-[#7D1920]/20 p-3 rounded-lg text-center font-serif text-sm text-[#ff8e95]">
                {apiError}
              </div>
            )}

            <div className="space-y-4">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                error={errors.name}
                theme="dark"
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                error={errors.email}
                theme="dark"
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                error={errors.password}
                theme="dark"
              />
            </div>

            <Button type="submit" className="w-full mt-8 bg-[#7D1920] hover:bg-[#601217] text-white rounded-full py-6 font-serif text-base tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1" isLoading={isLoading}>
              Register Account
            </Button>
          </form>

          <div className="mt-10 text-center">
            <p className="font-serif text-sm text-white/60">
              Already have an account?{" "}
              <Link href={ROUTES.LOGIN} className="text-white hover:text-[#ff8e95] underline underline-offset-4 transition-colors">
                Sign in instead
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

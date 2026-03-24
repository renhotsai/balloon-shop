import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

const paddingClasses = { none: "", sm: "p-3", md: "p-5", lg: "p-7" };

export function Card({ children, className = "", padding = "md", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white shadow-sm
        ${paddingClasses[padding]}
        ${hover ? "transition-shadow hover:shadow-md cursor-pointer" : ""}
        ${className}`}
    >
      {children}
    </div>
  );
}

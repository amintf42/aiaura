"use client";
import React from "react";

// Main Container Component
export const LampContainer = ({ children, className }) => {
  return (
    <div>
    <div
      className={`z-[-10] translate-y-[120px] 
      w-[70%] max-w-[1200px] h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px] 
      bg-[radial-gradient(farthest-side_at_top,teal,#0000)] mx-auto ${className}`}
    >
      {children}
    </div>
    </div>
  );
};

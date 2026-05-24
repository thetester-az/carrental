"use client";

import { useState } from "react";
import Image from "next/image";
import { Bookmark, BookmarkCheck, Star } from "lucide-react";

type CarColor = "red" | "gray" | "white";

const colorConfig: Record<CarColor, { bg: string; label: string }> = {
  red: { bg: "bg-red-500", label: "Crimson Red" },
  gray: { bg: "bg-gray-500", label: "Stealth Gray" },
  white: { bg: "bg-white border-2 border-gray-200", label: "Arctic White" },
};

export default function VehicleCard() {
  const [selectedColor, setSelectedColor] = useState<CarColor>("red");
  const [bookmarked, setBookmarked] = useState(false);

  const gradientBg = {
    red: "from-red-50 via-rose-50 to-white",
    gray: "from-gray-100 via-slate-50 to-white",
    white: "from-slate-50 via-gray-50 to-white",
  }[selectedColor];

  return (
    <div className={`relative bg-gradient-to-br ${gradientBg} rounded-2xl shadow-md shadow-black/6 border border-gray-100 p-5 overflow-hidden transition-all duration-500 card-hover`}>
      {/* Decorative glow */}
      <div className={`absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-20 blur-3xl pointer-events-none transition-all duration-500 ${
        selectedColor === "red" ? "bg-red-400" : selectedColor === "gray" ? "bg-gray-400" : "bg-blue-200"
      }`} />

      {/* Header row */}
      <div className="flex items-start justify-between mb-1 relative z-10">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">Chevrolet C8</h1>
          <p className="text-sm text-gray-500 font-medium mt-0.5">Corvette Stingray</p>
        </div>
        <button
          id="bookmark-btn"
          onClick={() => setBookmarked(!bookmarked)}
          className={`p-2 rounded-xl transition-all duration-200 ${
            bookmarked
              ? "bg-[#4A90D9]/10 text-[#4A90D9]"
              : "bg-white/60 text-gray-400 hover:text-[#4A90D9] hover:bg-[#4A90D9]/10"
          }`}
          aria-label={bookmarked ? "Remove from saved" : "Save car"}
        >
          {bookmarked ? (
            <BookmarkCheck className="w-5 h-5" />
          ) : (
            <Bookmark className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4 relative z-10">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${i <= 4 ? "star-filled fill-amber-400" : "star-empty"}`}
          />
        ))}
        <span className="text-xs text-gray-500 ml-1 font-medium">4.8 (1.2k reviews)</span>
      </div>

      {/* Car image */}
      <div className="relative w-full h-48 flex items-center justify-center my-2 z-10">
        <Image
          src="/corvette-c8.png"
          alt="Chevrolet C8 Corvette Stingray"
          fill
          className="object-contain drop-shadow-2xl"
          priority
        />
      </div>

      {/* Color selectors */}
      <div className="flex items-center justify-end gap-2 mt-4 relative z-10">
        <span className="text-xs text-gray-400 font-medium mr-1">
          {colorConfig[selectedColor].label}
        </span>
        {(Object.keys(colorConfig) as CarColor[]).map((color) => (
          <button
            key={color}
            id={`color-${color}`}
            onClick={() => setSelectedColor(color)}
            aria-label={`Select ${colorConfig[color].label}`}
            className={`w-5 h-5 rounded-full transition-all duration-200 ${colorConfig[color].bg} ${
              selectedColor === color
                ? "ring-2 ring-offset-2 ring-[#4A90D9] scale-110"
                : "hover:scale-110 hover:ring-2 hover:ring-offset-2 hover:ring-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Price tag */}
      <div className="mt-3 flex items-center justify-between relative z-10">
        <div>
          <span className="text-2xl font-extrabold text-gray-900">$800</span>
          <span className="text-gray-400 text-sm font-medium"> / day</span>
        </div>
        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
          Available Now
        </span>
      </div>
    </div>
  );
}

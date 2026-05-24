"use client";

import Image from "next/image";
import { Star, MessageCircle, ExternalLink } from "lucide-react";

export default function DealerCard() {
  return (
    <div className="bg-white rounded-2xl shadow-md shadow-black/6 border border-gray-100 p-5 card-hover">
      {/* Dealer info */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-100">
          <Image
            src="/dealer-logo.png"
            alt="RentCar Dealer Logo"
            fill
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-gray-900 text-sm leading-tight">RentCar</h3>
          <p className="text-gray-500 text-xs mt-0.5 leading-tight">Car Rental Service</p>
          <div className="flex items-center gap-0.5 mt-1.5">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-3 h-3 star-filled fill-amber-400" />
            ))}
            <Star className="w-3 h-3 star-empty text-gray-300" />
          </div>
        </div>
      </div>

      {/* Ratings badge */}
      <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 rounded-lg border border-amber-100 mb-4">
        <div className="flex">
          {[1, 2, 3, 4].map((i) => (
            <Star key={i} className="w-3.5 h-3.5 star-filled fill-amber-400" />
          ))}
          <Star className="w-3.5 h-3.5 text-gray-300" />
        </div>
        <span className="text-xs text-gray-600 font-medium">
          4.0 <span className="text-gray-400">(2,354 ratings)</span>
        </span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: "Fleet", value: "150+" },
          { label: "Cities", value: "24" },
          { label: "Years", value: "12" },
        ].map(({ label, value }) => (
          <div key={label} className="text-center py-2 bg-gray-50 rounded-lg">
            <p className="text-sm font-bold text-gray-800">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        ))}
      </div>

      {/* Verified badge */}
      <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-green-50 rounded-lg border border-green-100">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-xs text-green-700 font-semibold">Verified Dealer · Online Now</span>
      </div>

      {/* Action buttons */}
      <div className="space-y-2">
        <button
          id="send-message-btn"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-[#4A90D9] text-[#4A90D9] text-sm font-semibold hover:bg-[#4A90D9] hover:text-white transition-all duration-200"
        >
          <MessageCircle className="w-4 h-4" />
          Send Message
        </button>
        <button
          id="visit-profile-btn"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#4A90D9] text-white text-sm font-semibold hover:bg-[#2563EB] transition-all duration-200 shadow-md shadow-blue-500/20"
        >
          <ExternalLink className="w-4 h-4" />
          Visit Profile
        </button>
      </div>
    </div>
  );
}

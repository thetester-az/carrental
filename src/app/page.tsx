"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import BookingCard, { ReservationSummary } from "@/components/BookingCard";
import VehicleCard from "@/components/VehicleCard";
import DealerCard from "@/components/DealerCard";
import VehicleInfo from "@/components/VehicleInfo";
import { TrendingUp, Shield, Headphones } from "lucide-react";

const breadcrumbs = [
  { label: "Home", href: "#" },
  { label: "Popular Cars", href: "#" },
  { label: "Chevrolet C8", active: true },
];

const highlights = [
  { icon: TrendingUp, label: "Best Value", desc: "Price match guaranteed", color: "text-[#4A90D9]", bg: "bg-blue-50" },
  { icon: Shield, label: "Fully Insured", desc: "Comprehensive coverage", color: "text-green-500", bg: "bg-green-50" },
  { icon: Headphones, label: "24/7 Support", desc: "Always here to help", color: "text-purple-500", bg: "bg-purple-50" },
];

export default function HomePage() {
  const [reservation, setReservation] = useState<ReservationSummary | null>(null);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#F8F9FA" }}>
      <Navbar />

      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12">
        {/* Breadcrumbs */}
        <Breadcrumbs crumbs={breadcrumbs} />

        {/* Page title & highlights */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Chevrolet C8 Corvette</h1>
            <p className="text-gray-500 text-sm mt-1">
              Mid-engine sports car · 2020–Present · Listed by RentCar
            </p>
          </div>
          <div className="flex items-center gap-3">
            {highlights.map(({ icon: Icon, label, desc, color, bg }) => (
              <div key={label} className="hidden lg:flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className={`w-7 h-7 ${bg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 items-start">
          {/* LEFT: Booking Card */}
          <div className="w-full">
            <BookingCard onReservationChange={setReservation} />

            {/* Reservation summary banner (when reserved) */}
            {reservation && (
              <div className="mt-4 bg-white rounded-2xl border border-[#4A90D9]/20 shadow-md p-4 animate-[fadeIn_0.3s_ease]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-sm font-bold text-gray-800">Active Booking Details</p>
                </div>
                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Pick Up</span>
                    <span className="font-semibold">{reservation.pickupDate} at {reservation.pickupTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Return</span>
                    <span className="font-semibold">{reservation.returnDate} at {reservation.returnTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Location</span>
                    <span className="font-semibold truncate max-w-[140px]">{reservation.location}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-100 mt-2">
                    <span className="font-bold text-gray-700">Total Cost</span>
                    <span className="font-extrabold text-[#2563EB]">${reservation.totalCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Vehicle Details */}
          <div className="space-y-5">
            {/* Top row: Vehicle card + Dealer card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <VehicleCard />
              <DealerCard />
            </div>

            {/* Vehicle info */}
            <VehicleInfo />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f1117] text-gray-500 py-6 px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© 2024 <span className="text-[#6CB4F5] font-semibold">Otur sür</span>. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Support"].map((link) => (
              <a key={link} href="#" className="hover:text-gray-300 transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

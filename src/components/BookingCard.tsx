"use client";

import { useState, useEffect } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  AlertCircle,
  CreditCard,
  CheckCircle2,
} from "lucide-react";
import { differenceInHours, differenceInDays, format } from "date-fns";

interface BookingCardProps {
  onReservationChange?: (summary: ReservationSummary | null) => void;
}

export interface ReservationSummary {
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  location: string;
  totalDays: number;
  totalHours: number;
  totalCost: number;
  breakdown: string;
}

const RATE_PER_DAY = 800;
const RATE_PER_HOUR = 120;

function calculateCost(
  pickupDate: string,
  pickupTime: string,
  returnDate: string,
  returnTime: string
): { cost: number; days: number; hours: number; breakdown: string } | null {
  if (!pickupDate || !pickupTime || !returnDate || !returnTime) return null;

  const pickup = new Date(`${pickupDate}T${pickupTime}`);
  const ret = new Date(`${returnDate}T${returnTime}`);

  if (ret <= pickup) return null;

  const totalHours = differenceInHours(ret, pickup);
  const days = Math.floor(totalHours / 24);
  const remainingHours = totalHours % 24;

  let cost = 0;
  let breakdown = "";

  if (days > 0 && remainingHours > 0) {
    cost = days * RATE_PER_DAY + remainingHours * RATE_PER_HOUR;
    breakdown = `${days} day${days > 1 ? "s" : ""} × $${RATE_PER_DAY} + ${remainingHours} hr${remainingHours > 1 ? "s" : ""} × $${RATE_PER_HOUR}`;
  } else if (days > 0) {
    cost = days * RATE_PER_DAY;
    breakdown = `${days} day${days > 1 ? "s" : ""} × $${RATE_PER_DAY}`;
  } else {
    cost = totalHours * RATE_PER_HOUR;
    breakdown = `${totalHours} hr${totalHours > 1 ? "s" : ""} × $${RATE_PER_HOUR}`;
  }

  return { cost, days, hours: totalHours, breakdown };
}

export default function BookingCard({ onReservationChange }: BookingCardProps) {
  const today = format(new Date(), "yyyy-MM-dd");
  const nowTime = format(new Date(), "HH:mm");

  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [location, setLocation] = useState("");
  const [reserved, setReserved] = useState(false);

  const calc = calculateCost(pickupDate, pickupTime, returnDate, returnTime);
  const isFormValid =
    pickupDate &&
    pickupTime &&
    returnDate &&
    returnTime &&
    location.trim().length > 0 &&
    calc !== null;

  useEffect(() => {
    if (isFormValid && calc) {
      onReservationChange?.({
        pickupDate,
        pickupTime,
        returnDate,
        returnTime,
        location,
        totalDays: calc.days,
        totalHours: calc.hours,
        totalCost: calc.cost,
        breakdown: calc.breakdown,
      });
    } else {
      onReservationChange?.(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pickupDate, pickupTime, returnDate, returnTime, location]);

  const handleReserve = () => {
    if (isFormValid) {
      setReserved(true);
      setTimeout(() => setReserved(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-black/8 border border-gray-100 overflow-hidden sticky top-20">
      {/* Card header */}
      <div className="bg-gradient-to-r from-[#1a1f2e] to-[#0f1117] px-5 py-4">
        <h2 className="text-white font-bold text-lg">Book Your Ride</h2>
        <p className="text-gray-400 text-xs mt-0.5">Fill in the details below to reserve</p>
      </div>

      <div className="p-5 space-y-4">
        {/* Pickup Date & Time */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Pick Up Date & Time
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                id="pickup-date"
                type="date"
                min={today}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent transition-all"
              />
            </div>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                id="pickup-time"
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Return Date & Time */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Return Date & Time
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                id="return-date"
                type="date"
                min={pickupDate || today}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent transition-all"
              />
            </div>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                id="return-time"
                type="time"
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Pick Up Location */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Pick Up Location
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              id="pickup-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter city or address..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent transition-all placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-200" />

        {/* Rental Info */}
        <div className="space-y-2">
          <div className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-gray-50">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#4A90D9]" />
              <span className="text-sm text-gray-600 font-medium">Rent Per Day</span>
            </div>
            <span className="text-sm font-bold text-gray-800">$800</span>
          </div>
          <div className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-gray-50">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#4A90D9]" />
              <span className="text-sm text-gray-600 font-medium">Rent Per Hour</span>
            </div>
            <span className="text-sm font-bold text-gray-800">$120</span>
          </div>
        </div>

        {/* Dynamic Price Summary */}
        {isFormValid && calc ? (
          <div className="rounded-xl bg-gradient-to-br from-[#4A90D9]/10 to-[#2563EB]/10 border border-[#4A90D9]/20 p-4 space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-[#4A90D9]" />
              <span className="text-[#2563EB] font-semibold text-sm">Price Summary</span>
            </div>
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Duration</span>
                <span className="font-medium text-gray-800">
                  {calc.days > 0 ? `${calc.days}d ` : ""}
                  {calc.hours % 24 > 0 ? `${calc.hours % 24}h` : ""}
                  {calc.days === 0 && calc.hours % 24 === 0 ? `${calc.hours}h` : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Calculation</span>
                <span className="font-medium text-gray-800">{calc.breakdown}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#4A90D9]/20">
                <span className="font-bold text-gray-700">Total</span>
                <span className="font-bold text-[#2563EB] text-base">${calc.cost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-700 leading-relaxed">
              <span className="text-red-500 font-bold">* </span>
              After selecting days and times, your calculated rent amount and summary will be displayed below.
            </p>
          </div>
        )}

        {/* Reserve Button */}
        <button
          id="reserve-now-btn"
          onClick={handleReserve}
          disabled={!isFormValid}
          className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
            isFormValid
              ? reserved
                ? "bg-green-500 text-white scale-98 shadow-lg shadow-green-500/30"
                : "bg-gradient-to-r from-[#4A90D9] to-[#2563EB] text-white hover:from-[#5BA3EC] hover:to-[#3B82F6] shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 reserve-btn-active"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {reserved ? (
            <span className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Reserved Successfully!
            </span>
          ) : (
            "Reserve Now"
          )}
        </button>

        {isFormValid && !reserved && (
          <p className="text-center text-xs text-gray-400">
            No charge until your trip begins · Free cancellation
          </p>
        )}
      </div>
    </div>
  );
}

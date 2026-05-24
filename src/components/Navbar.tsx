"use client";

import { useState } from "react";
import {
  Home,
  Car,
  Building2,
  MessageSquare,
  History,
  Bell,
  Plus,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Zap,
} from "lucide-react";

const navLinks = [
  { label: "Home", icon: Home, href: "#", active: false },
  { label: "Cars", icon: Car, href: "#", active: true },
  { label: "Dealers", icon: Building2, href: "#", active: false },
  { label: "Message", icon: MessageSquare, href: "#", active: false },
  { label: "History", icon: History, href: "#", active: false },
];

export default function Navbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0f1117] shadow-lg shadow-black/20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4A90D9] to-[#2563EB] flex items-center justify-center shadow-md shadow-blue-500/30">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            Otur <span className="text-[#6CB4F5]">sür</span>
          </span>
        </div>

        {/* Center nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, icon: Icon, href, active }) => (
            <a
              key={label}
              href={href}
              id={`nav-${label.toLowerCase()}`}
              className={`nav-link flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                active
                  ? "text-[#6CB4F5] bg-white/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-[#6CB4F5]" : ""}`} />
              {label}
              {active && (
                <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-[#6CB4F5] inline-block" />
              )}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Add button */}
          <button
            id="nav-add-btn"
            className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center hover:from-green-300 hover:to-green-500 transition-all duration-200 shadow-md shadow-green-500/30 hover:scale-105"
            aria-label="Add new listing"
          >
            <Plus className="w-4 h-4 text-white font-bold" strokeWidth={3} />
          </button>

          {/* Notification bell */}
          <div className="relative">
            <button
              id="nav-notifications-btn"
              onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all duration-200 relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-gray-300" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#0f1117]" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-10 w-72 bg-[#1a1f2e] rounded-xl shadow-2xl border border-white/10 overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-white font-semibold text-sm">Notifications</p>
                </div>
                {[
                  { text: "Your reservation for Chevrolet C8 is confirmed", time: "2m ago" },
                  { text: "New message from RentCar dealer", time: "1h ago" },
                  { text: "Price drop on BMW M4 — 15% off today", time: "3h ago" },
                ].map((n, i) => (
                  <div key={i} className="px-4 py-3 hover:bg-white/5 cursor-pointer border-b border-white/5 last:border-0">
                    <p className="text-gray-300 text-xs leading-relaxed">{n.text}</p>
                    <p className="text-gray-500 text-xs mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profile dropdown */}
          <div className="relative">
            <button
              id="nav-profile-btn"
              onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
              className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white/10 transition-all duration-200"
              aria-label="Profile menu"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4A90D9] to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                JS
              </div>
              <span className="hidden sm:block text-gray-300 text-sm font-medium">John S.</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}
              />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-10 w-48 bg-[#1a1f2e] rounded-xl shadow-2xl border border-white/10 overflow-hidden z-50">
                {[
                  { icon: User, label: "My Profile", id: "nav-my-profile" },
                  { icon: Settings, label: "Settings", id: "nav-settings" },
                  { icon: LogOut, label: "Sign Out", id: "nav-signout" },
                ].map(({ icon: Icon, label, id }) => (
                  <button
                    key={label}
                    id={id}
                    className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm"
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex items-center gap-1 px-4 pb-2 overflow-x-auto">
        {navLinks.map(({ label, icon: Icon, href, active }) => (
          <a
            key={label}
            href={href}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              active ? "text-[#6CB4F5] bg-white/10" : "text-gray-400"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

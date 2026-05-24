"use client";

import {
  Zap,
  Gauge,
  Cpu,
  Droplets,
  CheckCircle2,
  Wrench,
  Circle,
} from "lucide-react";

const specs = [
  {
    icon: Cpu,
    value: "3745 CC",
    subtitle: "3.0L",
    label: "Engine Displacement",
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    icon: Zap,
    value: "495.7",
    subtitle: "HORSEPOWER",
    label: "Power Output",
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    icon: Gauge,
    value: "194 Mph",
    subtitle: "TOP SPEED",
    label: "Maximum Speed",
    color: "text-[#4A90D9]",
    bg: "bg-blue-50",
  },
  {
    icon: Droplets,
    value: "8 Speed",
    subtitle: "DUAL CLUTCH",
    label: "Transmission",
    color: "text-green-500",
    bg: "bg-green-50",
  },
];

const conditions = [
  { label: "Front & Rear Brakes", status: "Excellent" },
  { label: "Engine Condition", status: "Excellent" },
  { label: "Average Mileage", status: "31.5 km/L" },
];

const repairs = [
  {
    service: "Drain Engine Oil (Mobil1 15W-50)",
    time: "2 days ago",
    icon: Droplets,
  },
  {
    service: "New Front Tyre Installed (1 pair)",
    time: "1 day ago",
    icon: CheckCircle2,
  },
  {
    service: "Air Filter replaced",
    time: "1 day ago",
    icon: Wrench,
  },
];

export default function VehicleInfo() {
  return (
    <div className="bg-white rounded-2xl shadow-md shadow-black/6 border border-gray-100 p-5 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1 h-5 bg-gradient-to-b from-[#4A90D9] to-[#2563EB] rounded-full" />
          <h2 className="text-lg font-bold text-gray-900">Vehicle Information</h2>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">
          The Chevrolet C8 Corvette Stingray is a sports car manufactured by General Motors under the
          Chevrolet brand. It was introduced in 2020 as the eighth generation of the Corvette and marked
          a significant departure from its predecessors by featuring a mid-engine layout.
        </p>
      </div>

      {/* Specs grid */}
      <div>
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          Performance Specs
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {specs.map(({ icon: Icon, value, subtitle, label, color, bg }) => (
            <div
              key={value}
              className="spec-card rounded-xl p-3.5 border border-gray-100 hover:border-[#4A90D9]/30 transition-all duration-200 card-hover group"
            >
              <div className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <p className="font-extrabold text-gray-900 text-sm leading-tight">{value}</p>
              <p className={`text-xs font-semibold ${color} mt-0.5`}>{subtitle}</p>
              <p className="text-xs text-gray-400 mt-1 leading-tight">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom split */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Vehicle Condition */}
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
            Vehicle Condition
          </h3>
          <div className="space-y-2.5">
            {conditions.map(({ label, status }) => (
              <div
                key={label}
                className="flex items-center justify-between py-2 px-3 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div className="flex items-center gap-2.5">
                  <Circle className="w-3.5 h-3.5 text-[#4A90D9] fill-[#4A90D9]/20" />
                  <span className="text-sm text-gray-700 font-medium">{label}</span>
                </div>
                <span className="badge-excellent">{status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Repairs */}
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Wrench className="w-3.5 h-3.5 text-[#4A90D9]" />
            Recent Repair & Services
          </h3>
          <div className="space-y-2.5">
            {repairs.map(({ service, time, icon: Icon }, i) => (
              <div key={i} className="flex items-start gap-3 py-2 px-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-6 h-6 rounded-lg bg-[#4A90D9]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-3 h-3 text-[#4A90D9]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-700 font-medium leading-tight">{service}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

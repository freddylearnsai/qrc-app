"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { toDateKey } from "@/lib/utils";
import { SCHEDULE_COLORS } from "@/constants";
import type { ScheduleEntryType } from "@/types";

// Mock schedule data
const today = new Date();
const MOCK_ENTRIES: Array<{ date: string; type: ScheduleEntryType }> = [
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 3)), type: "quiz" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 3)), type: "learning" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 5)), type: "login" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 7)), type: "learning" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 10)), type: "quiz" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 12)), type: "login" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 14)), type: "learning" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 14)), type: "quiz" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 18)), type: "login" },
  { date: toDateKey(new Date(today.getFullYear(), today.getMonth(), 20)), type: "learning" },
  { date: toDateKey(today), type: "login" },
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const LEGEND: Array<{ type: ScheduleEntryType; label: string }> = [
  { type: "quiz", label: "Quiz Taken" },
  { type: "learning", label: "Learning" },
  { type: "login", label: "Attendance" },
];

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return { firstDay, daysInMonth };
}

export default function SchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const { firstDay, daysInMonth } = getMonthDays(year, month);
  const todayKey = toDateKey(today);

  function prevMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  function getDotsForDay(day: number): ScheduleEntryType[] {
    const key = toDateKey(new Date(year, month, day));
    const types = new Set(
      MOCK_ENTRIES.filter((e) => e.date === key).map((e) => e.type)
    );
    return Array.from(types);
  }

  const monthLabel = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Header title="Schedule" />
      <div className="flex flex-col gap-md px-md pb-md">
        <Card id="calendar-card">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-md">
            <button
              id="cal-prev"
              onClick={prevMonth}
              className="p-2 rounded-md hover:bg-surface-base transition-colors duration-fast"
              aria-label="Previous month"
            >
              <ChevronLeftIcon className="w-5 h-5 text-black" />
            </button>
            <h2 className="text-h3 text-black">{monthLabel}</h2>
            <button
              id="cal-next"
              onClick={nextMonth}
              className="p-2 rounded-md hover:bg-surface-base transition-colors duration-fast"
              aria-label="Next month"
            >
              <ChevronRightIcon className="w-5 h-5 text-black" />
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {WEEKDAYS.map((d) => (
              <div key={d} className="text-center text-caps text-outline py-1">
                {d}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for offset */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="h-12" />
            ))}

            {/* Day cells */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayKey = toDateKey(new Date(year, month, day));
              const isToday = dayKey === todayKey;
              const dots = getDotsForDay(day);

              return (
                <button
                  key={day}
                  id={`cal-day-${day}`}
                  type="button"
                  className={cn(
                    "h-12 flex flex-col items-center justify-center rounded-md",
                    "text-sm transition-colors duration-fast",
                    "hover:bg-surface-base",
                    isToday && "bg-brand-ghost ring-1 ring-brand font-bold text-brand"
                  )}
                >
                  <span>{day}</span>
                  {dots.length > 0 && (
                    <div className="flex gap-0.5 mt-0.5">
                      {dots.map((type) => (
                        <span
                          key={type}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: SCHEDULE_COLORS[type] }}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Legend */}
        <Card id="calendar-legend">
          <h3 className="text-sm font-bold text-black mb-3">Legend</h3>
          <div className="flex flex-wrap gap-lg">
            {LEGEND.map(({ type, label }) => (
              <div key={type} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: SCHEDULE_COLORS[type] }}
                />
                <span className="text-sm text-black">{label}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  BookOpenIcon,
  PencilSquareIcon,
  CalendarDaysIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";

interface NavTab {
  label: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  isCta?: boolean;
}

const tabs: NavTab[] = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: HomeIcon },
  { label: "Learn", href: ROUTES.LEARN, icon: BookOpenIcon },
  { label: "Take a Quiz", href: ROUTES.QUIZ, icon: PencilSquareIcon, isCta: true },
  { label: "Schedule", href: ROUTES.SCHEDULE, icon: CalendarDaysIcon },
  { label: "Menu", href: ROUTES.MENU, icon: Bars3Icon },
];

function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      id="bottom-nav"
      className="fixed bottom-0 left-0 right-0 z-50 bg-surface-white border-t border-surface-base"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Main navigation"
    >
      <div className="flex items-end justify-around max-w-lg mx-auto h-16 px-2">
        {tabs.map((tab) => {
          const isActive = pathname.startsWith(tab.href);
          const Icon = tab.icon;

          if (tab.isCta) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                id={`nav-${tab.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={cn(
                  "flex flex-col items-center justify-center -mt-4",
                  "relative"
                )}
              >
                <span
                  className={cn(
                    "flex items-center justify-center w-14 h-14 rounded-full",
                    "bg-brand text-white shadow-card",
                    "transition-all duration-fast",
                    "hover:bg-brand-dark hover:shadow-card-hover",
                    "active:scale-[0.95]"
                  )}
                >
                  <Icon className="w-6 h-6" />
                </span>
                <span className={cn("text-caps mt-1", isActive ? "text-brand" : "text-outline")}>
                  {tab.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              id={`nav-${tab.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-2 px-1 min-w-[56px]",
                "transition-colors duration-fast",
                isActive ? "border-t-2 border-brand" : "border-t-2 border-transparent"
              )}
            >
              <Icon
                className={cn("w-6 h-6", isActive ? "text-brand" : "text-outline")}
              />
              <span
                className={cn("text-caps", isActive ? "text-brand font-bold" : "text-outline")}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export { BottomNav };

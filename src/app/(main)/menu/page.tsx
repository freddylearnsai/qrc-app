"use client";

import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/providers/auth-provider";
import {
  UserCircleIcon,
  BellIcon,
  BookmarkIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  ArrowRightStartOnRectangleIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href?: string;
  action?: () => void;
  destructive?: boolean;
}

export default function MenuPage() {
  const { user, logOut } = useAuth();

  const menuGroups: MenuItem[][] = [
    [
      { id: "profile", label: "Profile & Account", icon: UserCircleIcon },
      { id: "reminders", label: "Study Reminders", icon: BellIcon },
    ],
    [
      { id: "bookmarks", label: "Bookmarked Questions", icon: BookmarkIcon },
      { id: "analytics", label: "Performance Analytics", icon: ChartBarIcon },
    ],
    [
      { id: "settings", label: "App Settings", icon: Cog6ToothIcon },
      { id: "help", label: "About & Help", icon: QuestionMarkCircleIcon },
    ],
    [
      {
        id: "signout",
        label: "Sign Out",
        icon: ArrowRightStartOnRectangleIcon,
        action: logOut,
        destructive: true,
      },
    ],
  ];

  return (
    <>
      <Header title="Menu" />
      <div className="flex flex-col gap-md px-md pb-md">
        {/* User info card */}
        <Card id="menu-user-card" className="flex items-center gap-md">
          {user?.user_metadata?.avatar_url ? (
            <div className="relative w-14 h-14 rounded-full border-2 border-surface-base overflow-hidden">
              <Image
                src={user.user_metadata.avatar_url}
                alt={user.user_metadata.full_name ?? "Profile"}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-full bg-brand-ghost flex items-center justify-center">
              <span className="text-h3 font-bold text-brand">
                {user?.user_metadata?.full_name?.charAt(0) ?? "?"}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h2 className="text-body font-bold text-black truncate">
              {user?.user_metadata?.full_name ?? "User"}
            </h2>
            <p className="text-sm text-outline truncate">{user?.email}</p>
          </div>
        </Card>

        {/* Menu groups */}
        {menuGroups.map((group, gi) => (
          <Card key={gi} className="flex flex-col divide-y divide-surface-base p-0 overflow-hidden">
            {group.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`menu-${item.id}`}
                  type="button"
                  onClick={item.action}
                  className={cn(
                    "flex items-center gap-md px-4 py-3.5 min-h-[48px]",
                    "transition-colors duration-fast",
                    "hover:bg-surface-base active:bg-surface-high",
                    item.destructive ? "text-error" : "text-black"
                  )}
                >
                  <Icon className={cn("w-5 h-5 shrink-0", item.destructive ? "text-error" : "text-outline")} />
                  <span className="flex-1 text-left text-sm font-bold">{item.label}</span>
                  {!item.destructive && (
                    <ChevronRightIcon className="w-4 h-4 text-outline shrink-0" />
                  )}
                </button>
              );
            })}
          </Card>
        ))}

        <p className="text-center text-caps text-outline mt-md">
          ChemWise v1.0.0
        </p>
      </div>
    </>
  );
}

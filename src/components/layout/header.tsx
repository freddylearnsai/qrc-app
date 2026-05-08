"use client";

import { useAuth } from "@/providers/auth-provider";
import Image from "next/image";

interface HeaderProps {
  title: string;
}

function Header({ title }: HeaderProps) {
  const { user } = useAuth();

  return (
    <header
      id="page-header"
      className="flex items-center justify-between px-md py-md sticky top-0 z-40 bg-surface/80 backdrop-blur-md"
    >
      <h1 className="text-h2 text-black truncate">{title}</h1>

      {user?.user_metadata?.avatar_url ? (
        <div className="relative w-10 h-10 rounded-full border-2 border-surface-base overflow-hidden">
          <Image
            src={user.user_metadata.avatar_url}
            alt={user.user_metadata.full_name ?? "Profile"}
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      ) : (
        <div className="w-10 h-10 rounded-full bg-brand-ghost flex items-center justify-center">
          <span className="text-sm font-bold text-brand">
            {user?.user_metadata?.full_name?.charAt(0) ?? "?"}
          </span>
        </div>
      )}
    </header>
  );
}

export { Header };

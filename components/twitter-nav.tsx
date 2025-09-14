"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Home,
  Search,
  Bell,
  Mail,
  Bookmark,
  User,
  MoreHorizontal,
  PenSquare,
  LogOut,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TwitterNavProps {
  user?: {
    id: string;
    username: string;
    full_name: string;
    avatar_url?: string;
  };
}

export function TwitterNav({ user }: TwitterNavProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Home" },
    { href: "/explore", icon: Search, label: "Explore" },
    { href: "/notifications", icon: Bell, label: "Notifications" },
    { href: "/messages", icon: Mail, label: "Messages" },
    { href: "/bookmarks", icon: Bookmark, label: "Bookmarks" },
    { href: `/profile/${user?.username}`, icon: User, label: "Profile" },
  ];

  const handleSignOut = async () => {
    await fetch("/api/auth/signout", { method: "POST" });
    window.location.href = "/";
  };

  return (
    <div className="w-64 h-screen fixed left-0 top-0 border-r border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4">
      {/* Logo */}
      <div className="mb-8 px-3">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-bold">X</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-8">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-3 py-3 rounded-full transition-colors hover:bg-gray-900/60 ${
                isActive ? "font-bold" : ""
              }`}
            >
              <item.icon
                className={`h-6 w-6 ${isActive ? "fill-current" : ""}`}
              />
              <span className="text-xl">{item.label}</span>
            </Link>
          );
        })}

        <Button
          asChild
          className="w-full mt-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3"
        >
          <Link href="/write">
            <PenSquare className="h-5 w-5 mr-2" />
            Post
          </Link>
        </Button>
      </nav>

      {/* User Profile */}
      {user && (
        <div className="absolute bottom-4 left-4 right-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-start p-3 h-auto rounded-full hover:bg-gray-900/60"
              >
                <Avatar className="h-10 w-10 mr-3">
                  <AvatarImage
                    src={user.avatar_url || "/placeholder.svg"}
                    alt={user.username}
                  />
                  <AvatarFallback>
                    {user.full_name?.charAt(0) || user.username.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-left">
                  <div className="font-semibold">{user.full_name}</div>
                  <div className="text-sm text-muted-foreground">
                    @{user.username}
                  </div>
                </div>
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem asChild>
                <Link href={`/profile/${user.username}`}>
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <ModeToggle />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  );
}

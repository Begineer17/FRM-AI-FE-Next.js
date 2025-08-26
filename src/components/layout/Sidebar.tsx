"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Compass,
  Home,
  MessageSquare,
  TrendingUp,
  Users,
  Wallet,
  Bookmark,
  Zap,
  Settings,
} from "lucide-react";

const navigation = [
  { name: "Feed", href: "/", icon: Home },
  { name: "Market", href: "/market", icon: TrendingUp },
  { name: "Community", href: "/community", icon: Users },
  { name: "Portfolio", href: "/portfolio", icon: BarChart3 },
  { name: "Wallet", href: "/wallet", icon: Wallet },
  { name: "Discover", href: "/discover", icon: Compass },
  { name: "Messages", href: "/messages", icon: MessageSquare },
  { name: "Saved", href: "/saved", icon: Bookmark },
];

const quickActions = [
  { name: "AI Analysis", href: "/analysis", icon: Zap, color: "text-primary" },
  { name: "Settings", href: "/settings", icon: Settings, color: "text-muted-foreground" },
];

export const Sidebar = () => {
  const pathname = usePathname();
  
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <aside className="hidden md:block w-64 min-h-screen p-6">
      <div className="sticky top-20 space-y-8">
        {/* Navigation */}
        <nav className="space-y-2">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-4 px-4 py-3 rounded-2xl transition-smooth hover:bg-muted/50 group",
                  active && "bg-primary text-primary-foreground font-medium shadow-elegant"
                )}
              >
                <item.icon className="h-6 w-6" />
                <span className="text-lg">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Create Post Button */}
        <Button className="w-full gradient-primary text-white rounded-2xl py-6 text-lg font-semibold shadow-elegant hover:shadow-glow transition-all duration-300">
          Create Post
        </Button>

        {/* Quick Actions */}
        <nav className="space-y-2">
          {quickActions.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-4 px-4 py-3 rounded-2xl transition-smooth hover:bg-muted/50",
                  active && "bg-primary text-primary-foreground font-medium shadow-elegant"
                )}
              >
                <item.icon className={cn("h-6 w-6", active ? "text-white" : item.color)} />
                <span className="text-lg">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Quick Stats */}
        <div className="financial-card rounded-2xl p-4 space-y-3">
          <h4 className="font-semibold">Your Stats</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Followers</span>
              <span className="font-semibold">1,234</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Following</span>
              <span className="font-semibold">567</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Posts</span>
              <span className="font-semibold">89</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
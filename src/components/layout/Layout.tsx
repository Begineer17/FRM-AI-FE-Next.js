"use client";

import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex justify-center">
        <Sidebar />
        {/* Main Feed Area - Twitter/Instagram style */}
        <main className="flex-1 max-w-2xl min-h-screen border-x border-border/40">
          <div className="px-4 py-6">
            {children}
          </div>
        </main>
        {/* Right Sidebar - Trending, Suggestions */}
        <aside className="hidden lg:block w-80 p-6">
          <div className="sticky top-20 space-y-6">
            {/* Trending Section */}
            <div className="financial-card rounded-2xl p-4">
              <h3 className="font-bold text-lg mb-4">Trending Now</h3>
              <div className="space-y-3">
                {[
                  { stock: "$TSLA", change: "+8.2%" },
                  { stock: "$NVDA", change: "+12.5%" },
                  { stock: "$AAPL", change: "+3.1%" },
                  { stock: "$MSFT", change: "+5.7%" }
                ].map((item, i) => (
                  <div key={item.stock} className="flex items-center justify-between hover:bg-muted/50 p-2 rounded-lg cursor-pointer transition-smooth">
                    <div>
                      <p className="font-semibold">{item.stock}</p>
                      <p className="text-sm text-muted-foreground">Trending in Finance</p>
                    </div>
                    <span className="text-xs bg-success/10 text-success px-2 py-1 rounded-full">
                      {item.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Who to Follow */}
            <div className="financial-card rounded-2xl p-4">
              <h3 className="font-bold text-lg mb-4">Who to Follow</h3>
              <div className="space-y-3">
                {[
                  { name: "Warren Buffett", handle: "@warrenbuffett", verified: true },
                  { name: "Cathie Wood", handle: "@cathiewood", verified: true },
                  { name: "Ray Dalio", handle: "@raydalio", verified: true }
                ].map((user) => (
                  <div key={user.handle} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full gradient-primary" />
                      <div>
                        <p className="font-semibold text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.handle}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="rounded-full">Follow</Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
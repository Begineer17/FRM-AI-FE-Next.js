import { Layout } from "@/components/layout/Layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved | FRM-AI",
  description: "Access your saved posts, analyses, and bookmarked content on FRM-AI.",
};

export default function SavedPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Saved Content</h1>
          <p className="text-muted-foreground">
            Access your saved posts, analyses, and bookmarked content
          </p>
        </div>

        <div className="grid gap-6">
          {/* Filter Tabs */}
          <div className="flex space-x-4 border-b">
            {["All", "Posts", "Analysis", "Charts", "News"].map((tab) => (
              <button
                key={tab}
                className="pb-3 px-1 border-b-2 border-transparent hover:border-primary transition-colors font-medium text-muted-foreground hover:text-foreground"
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Saved Items */}
          <div className="space-y-4">
            {[
              {
                type: "Post",
                title: "TSLA Breaking Through Resistance",
                author: "Alex Thompson",
                date: "2 days ago",
                tags: ["TSLA", "Breakout"]
              },
              {
                type: "Analysis",
                title: "AI Sector Deep Dive Analysis",
                author: "Sarah Chen",
                date: "1 week ago",
                tags: ["AI", "Analysis", "Tech"]
              },
              {
                type: "Chart",
                title: "S&P 500 Technical Analysis",
                author: "Mike Rodriguez",
                date: "3 days ago",
                tags: ["SPY", "Technical"]
              }
            ].map((item, index) => (
              <div key={index} className="financial-card rounded-2xl p-6 hover:shadow-elegant transition-all duration-300">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                      {item.type}
                    </span>
                    <span className="text-sm text-muted-foreground">{item.date}</span>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">
                    •••
                  </button>
                </div>
                
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground mb-3">by {item.author}</p>
                
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-muted/50 text-muted-foreground text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No more saved content to show. Start saving posts and analyses to build your collection!
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

import { Layout } from "@/components/layout/Layout";
import { Metadata } from "next";
import { TrendingUp, Users, Eye, MessageCircle, Share, Bookmark, Star, Award, Target, BarChart3, Globe, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Discover | FRM-AI",
  description: "Discover trending topics, popular traders, and market insights on FRM-AI.",
};

const trendingTopics = [
  { name: "AI Stocks", posts: "2.5K", growth: "+15.2%", color: "bg-blue-500" },
  { name: "Crypto Rally", posts: "1.8K", growth: "+28.7%", color: "bg-orange-500" },
  { name: "Fed Meeting", posts: "3.2K", growth: "+8.3%", color: "bg-green-500" },
  { name: "Earnings Season", posts: "4.1K", growth: "+12.1%", color: "bg-purple-500" },
  { name: "Tesla Analysis", posts: "1.2K", growth: "+22.4%", color: "bg-red-500" },
  { name: "Banking Sector", posts: "890", growth: "+5.7%", color: "bg-indigo-500" }
];

const popularTraders = [
  { 
    name: "Alex Chen", 
    username: "@alextrader", 
    followers: "25.4K", 
    winRate: "87%", 
    roi: "+156%",
    avatar: "/api/placeholder/40/40",
    verified: true,
    specialty: "Tech Stocks"
  },
  { 
    name: "Sarah Kim", 
    username: "@sarahanalyst", 
    followers: "18.2K", 
    winRate: "82%", 
    roi: "+134%",
    avatar: "/api/placeholder/40/40",
    verified: true,
    specialty: "Crypto"
  },
  { 
    name: "Mike Rodriguez", 
    username: "@mikefinance", 
    followers: "32.1K", 
    winRate: "79%", 
    roi: "+189%",
    avatar: "/api/placeholder/40/40",
    verified: false,
    specialty: "Options"
  },
  { 
    name: "Emma Thompson", 
    username: "@emmatrading", 
    followers: "15.7K", 
    winRate: "91%", 
    roi: "+203%",
    avatar: "/api/placeholder/40/40",
    verified: true,
    specialty: "Forex"
  }
];

const marketInsights = [
  {
    title: "Market Volatility Reaches New Highs",
    description: "VIX spike indicates increased uncertainty in the markets as investors await Fed decision.",
    author: "Market Research Team",
    time: "2h ago",
    views: "12.5K",
    category: "Analysis",
    trending: true
  },
  {
    title: "AI Sector Shows Strong Momentum",
    description: "Leading AI companies report robust earnings, driving sector-wide optimism and investment flows.",
    author: "Tech Analyst",
    time: "4h ago",
    views: "8.3K",
    category: "Sector Report",
    trending: false
  },
  {
    title: "Cryptocurrency Market Update",
    description: "Bitcoin breaks key resistance level while altcoins show mixed signals in today's trading session.",
    author: "Crypto Team",
    time: "6h ago",
    views: "15.2K",
    category: "Crypto",
    trending: true
  },
  {
    title: "Weekly Options Flow Analysis",
    description: "Unusual options activity suggests potential breakout in several major indices this week.",
    author: "Options Specialist",
    time: "1d ago",
    views: "6.8K",
    category: "Options",
    trending: false
  }
];

const featuredContent = [
  {
    type: "video",
    title: "Live: Market Opening Analysis",
    duration: "12:34",
    views: "45K",
    thumbnail: "/api/placeholder/300/200"
  },
  {
    type: "article",
    title: "Top 10 Stocks to Watch This Week",
    readTime: "5 min",
    views: "32K",
    thumbnail: "/api/placeholder/300/200"
  },
  {
    type: "podcast",
    title: "Trading Psychology Masterclass",
    duration: "48:22",
    views: "28K",
    thumbnail: "/api/placeholder/300/200"
  }
];

export default function DiscoverPage() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Discover
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore trending topics, follow top traders, and stay updated with the latest market insights
          </p>
        </div>

        {/* Featured Content */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center">
              <Star className="mr-3 text-yellow-500" />
              Featured Content
            </h2>
            <Button variant="outline">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredContent.map((content, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative">
                  <img src={content.thumbnail} alt={content.title} className="w-full h-48 object-cover" />
                  <Badge className="absolute top-3 left-3 capitalize">{content.type}</Badge>
                  {content.type === "video" && (
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {content.duration}
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">{content.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Eye className="mr-1 h-3 w-3" />
                      {content.views}
                    </span>
                    {content.readTime && <span>{content.readTime} read</span>}
                    {content.duration && content.type === "podcast" && <span>{content.duration}</span>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trending Topics */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <TrendingUp className="mr-3 text-green-500" />
                  Trending Topics
                </h2>
                <Button variant="outline">View All</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trendingTopics.map((topic, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${topic.color}`}></div>
                          <span className="font-semibold">#{topic.name}</span>
                        </div>
                        <Badge variant="secondary" className="text-green-600">
                          {topic.growth}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{topic.posts} posts</span>
                        <span className="flex items-center">
                          <MessageCircle className="mr-1 h-3 w-3" />
                          Trending
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Market Insights */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <BarChart3 className="mr-3 text-blue-500" />
                  Market Insights
                </h2>
                <Button variant="outline">View All</Button>
              </div>
              <div className="space-y-4">
                {marketInsights.map((insight, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline">{insight.category}</Badge>
                            {insight.trending && (
                              <Badge className="bg-red-500 text-white">
                                <Zap className="mr-1 h-3 w-3" />
                                Trending
                              </Badge>
                            )}
                          </div>
                          <h3 className="font-semibold text-lg mb-2">{insight.title}</h3>
                          <p className="text-muted-foreground mb-3">{insight.description}</p>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>by {insight.author}</span>
                            <div className="flex items-center space-x-4">
                              <span className="flex items-center">
                                <Eye className="mr-1 h-3 w-3" />
                                {insight.views}
                              </span>
                              <span>{insight.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="mr-1 h-4 w-4" />
                          Comment
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share className="mr-1 h-4 w-4" />
                          Share
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Bookmark className="mr-1 h-4 w-4" />
                          Save
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Popular Traders */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <Users className="mr-2 text-purple-500" />
                  Top Traders
                </h2>
                <Button variant="outline" size="sm">View All</Button>
              </div>
              <div className="space-y-4">
                {popularTraders.map((trader, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={trader.avatar} alt={trader.name} />
                          <AvatarFallback className="bg-gradient-to-r from-primary to-primary-glow text-white">
                            {trader.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-1">
                            <h3 className="font-semibold truncate">{trader.name}</h3>
                            {trader.verified && (
                              <Award className="h-4 w-4 text-blue-500" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{trader.username}</p>
                          <Badge variant="secondary" className="text-xs mt-1">{trader.specialty}</Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center mb-3">
                        <div>
                          <p className="text-sm font-semibold">{trader.followers}</p>
                          <p className="text-xs text-muted-foreground">Followers</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-green-600">{trader.winRate}</p>
                          <p className="text-xs text-muted-foreground">Win Rate</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-blue-600">{trader.roi}</p>
                          <p className="text-xs text-muted-foreground">ROI</p>
                        </div>
                      </div>
                      <Button className="w-full" size="sm">
                        Follow
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Quick Stats */}
            <section>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="mr-2 text-green-500" />
                    Community Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Active Users</span>
                    <span className="font-semibold">127.4K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Posts Today</span>
                    <span className="font-semibold">8.2K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Trending Topics</span>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-semibold text-green-600">78.3%</span>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}

'use client'

import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  Search, 
  Filter, 
  UserPlus,
  Star,
  MessageCircle,
  TrendingUp,
  Award,
  Target,
  Crown,
  Zap
} from "lucide-react";

const topTraders = [
  {
    id: 1,
    name: "Alexandra Chen",
    username: "@alextrader",
    avatar: "/api/placeholder/50/50",
    followers: 12400,
    accuracy: 94.2,
    totalReturns: 145.7,
    badge: "Elite",
    verified: true,
    isFollowing: false
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    username: "@marcustech",
    avatar: "/api/placeholder/50/50",
    followers: 8900,
    accuracy: 89.1,
    totalReturns: 112.3,
    badge: "Pro",
    verified: true,
    isFollowing: true
  },
  {
    id: 3,
    name: "Sarah Kim",
    username: "@sarahanalyst",
    avatar: "/api/placeholder/50/50",
    followers: 15600,
    accuracy: 91.8,
    totalReturns: 167.9,
    badge: "Elite",
    verified: true,
    isFollowing: false
  }
];

const trendingGroups = [
  {
    id: 1,
    name: "AI & Tech Traders",
    description: "Discussion about AI stocks and technology investments",
    members: 34500,
    posts: 1240,
    growth: 12.5,
    image: "/api/placeholder/60/60"
  },
  {
    id: 2,
    name: "Crypto Bulls",
    description: "Cryptocurrency trading strategies and market analysis",
    members: 28900,
    posts: 890,
    growth: 8.7,
    image: "/api/placeholder/60/60"
  },
  {
    id: 3,
    name: "Value Investors",
    description: "Long-term value investing and fundamental analysis",
    members: 19200,
    posts: 567,
    growth: 5.3,
    image: "/api/placeholder/60/60"
  }
];

const communityStats = [
  { label: "Total Members", value: "125K+", icon: Users, color: "text-primary" },
  { label: "Active Traders", value: "89K", icon: TrendingUp, color: "text-bull" },
  { label: "Daily Posts", value: "2.4K", icon: MessageCircle, color: "text-warning" },
  { label: "Success Rate", value: "87.3%", icon: Target, color: "text-success" }
];

const leaderboard = [
  { rank: 1, name: "Alex Chen", returns: "+245.7%", badge: "🥇" },
  { rank: 2, name: "Marcus Tech", returns: "+198.3%", badge: "🥈" },
  { rank: 3, name: "Sarah Kim", returns: "+187.9%", badge: "🥉" },
  { rank: 4, name: "David Park", returns: "+156.2%", badge: "" },
  { rank: 5, name: "Lisa Wang", returns: "+134.8%", badge: "" }
];

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [followingList, setFollowingList] = useState<number[]>([2]);
  const [activeTab, setActiveTab] = useState("traders");

  const handleFollow = (traderId: number) => {
    setFollowingList(prev => 
      prev.includes(traderId) 
        ? prev.filter(id => id !== traderId)
        : [...prev, traderId]
    );
  };

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case "Elite": return "gradient-primary text-white";
      case "Pro": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Community Hub</h1>
            <p className="text-muted-foreground">Connect with top traders and investment professionals</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search traders, groups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
            <Button className="gradient-primary text-white">
              <UserPlus className="h-4 w-4 mr-2" />
              Invite Friends
            </Button>
          </div>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {communityStats.map((stat) => (
            <Card key={stat.label} className="financial-card">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg gradient-primary`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-xl font-bold">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-muted">
            <TabsTrigger value="traders" className="flex items-center space-x-2">
              <Star className="h-4 w-4" />
              <span>Top Traders</span>
            </TabsTrigger>
            <TabsTrigger value="groups" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Groups</span>
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="flex items-center space-x-2">
              <Crown className="h-4 w-4" />
              <span>Leaderboard</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="traders" className="space-y-6">
            <div className="grid gap-6">
              {topTraders.map((trader) => (
                <Card key={trader.id} className="financial-card hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={trader.avatar} alt={trader.name} />
                          <AvatarFallback className="gradient-primary text-white text-lg">
                            {trader.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="text-xl font-bold">{trader.name}</h3>
                            {trader.verified && (
                              <div className="h-5 w-5 rounded-full gradient-primary flex items-center justify-center">
                                <div className="h-2 w-2 rounded-full bg-white" />
                              </div>
                            )}
                            <Badge className={getBadgeStyle(trader.badge)}>
                              {trader.badge}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-2">{trader.username}</p>
                          <p className="text-sm text-muted-foreground">
                            {trader.followers.toLocaleString()} followers
                          </p>
                        </div>
                      </div>

                      <div className="text-right space-y-2">
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <p className="text-sm text-muted-foreground">Accuracy</p>
                            <p className="font-bold text-success">{trader.accuracy}%</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Returns</p>
                            <p className="font-bold text-bull">+{trader.totalReturns}%</p>
                          </div>
                        </div>
                        
                        <Button
                          variant={followingList.includes(trader.id) ? "secondary" : "default"}
                          size="sm"
                          onClick={() => handleFollow(trader.id)}
                          className="w-full"
                        >
                          {followingList.includes(trader.id) ? "Following" : "Follow"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="groups" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingGroups.map((group) => (
                <Card key={group.id} className="financial-card hover-lift cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={group.image} alt={group.name} />
                        <AvatarFallback className="gradient-primary text-white">
                          {group.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <h3 className="font-bold mb-2">{group.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{group.description}</p>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Members</span>
                            <span className="font-medium">{group.members.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Posts</span>
                            <span className="font-medium">{group.posts}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Growth</span>
                            <span className="font-medium text-bull">+{group.growth}%</span>
                          </div>
                        </div>
                        
                        <Button variant="outline" size="sm" className="w-full mt-4">
                          Join Group
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="financial-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Crown className="h-5 w-5 text-warning" />
                  <span>Monthly Top Performers</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((trader) => (
                    <div key={trader.rank} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-smooth">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                          {trader.badge || trader.rank}
                        </div>
                        <div>
                          <p className="font-semibold">{trader.name}</p>
                          <p className="text-sm text-muted-foreground">Rank #{trader.rank}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-bull text-lg">{trader.returns}</p>
                        <p className="text-xs text-muted-foreground">Total Returns</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievement Section */}
            <Card className="financial-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-warning" />
                  <span>Your Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-warning/20 to-transparent">
                    <Award className="h-8 w-8 text-warning mx-auto mb-2" />
                    <p className="font-semibold">Top Performer</p>
                    <p className="text-sm text-muted-foreground">Top 10% this month</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-success/20 to-transparent">
                    <Target className="h-8 w-8 text-success mx-auto mb-2" />
                    <p className="font-semibold">Accuracy Expert</p>
                    <p className="text-sm text-muted-foreground">85%+ accuracy rate</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-primary/20 to-transparent">
                    <Zap className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold">Community Leader</p>
                    <p className="text-sm text-muted-foreground">1000+ followers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

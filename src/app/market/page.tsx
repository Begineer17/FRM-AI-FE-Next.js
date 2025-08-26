'use client'

import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Filter, 
  BarChart3, 
  Activity,
  Globe,
  Zap,
  AlertTriangle,
  Target
} from "lucide-react";

const topGainers = [
  { symbol: "NVDA", name: "NVIDIA Corp", price: 498.32, change: 12.88, changePercent: 2.65, volume: "63.8M" },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 124.67, change: 8.23, changePercent: 7.07, volume: "45.2M" },
  { symbol: "AAPL", name: "Apple Inc", price: 182.50, change: 2.45, changePercent: 1.36, volume: "89.1M" },
  { symbol: "MSFT", name: "Microsoft Corp", price: 378.85, change: 4.92, changePercent: 1.31, volume: "32.4M" }
];

const topLosers = [
  { symbol: "TSLA", name: "Tesla Inc", price: 248.73, change: -5.27, changePercent: -2.08, volume: "156.3M" },
  { symbol: "META", name: "Meta Platforms", price: 334.89, change: -8.45, changePercent: -2.46, volume: "78.9M" },
  { symbol: "NFLX", name: "Netflix Inc", price: 421.23, change: -6.78, changePercent: -1.58, volume: "23.7M" },
  { symbol: "GOOGL", name: "Alphabet Inc", price: 138.54, change: -1.89, changePercent: -1.34, volume: "41.2M" }
];

const sectors = [
  { name: "Technology", change: 1.23, color: "text-bull" },
  { name: "Healthcare", change: 0.87, color: "text-bull" },
  { name: "Financials", change: -0.45, color: "text-bear" },
  { name: "Energy", change: -1.23, color: "text-bear" },
  { name: "Consumer Discretionary", change: 0.34, color: "text-bull" },
  { name: "Real Estate", change: -0.78, color: "text-bear" }
];

const marketNews = [
  {
    id: 1,
    title: "Federal Reserve Hints at Rate Cut in Q2",
    summary: "Fed officials signal potential monetary policy shifts amid inflation concerns",
    time: "15 min ago",
    impact: "high",
    sentiment: "bullish"
  },
  {
    id: 2,
    title: "Tech Earnings Season Beats Expectations",
    summary: "Major tech companies report strong Q4 results, driving market optimism",
    time: "1 hour ago", 
    impact: "medium",
    sentiment: "bullish"
  },
  {
    id: 3,
    title: "Oil Prices Surge on Supply Chain Disruptions",
    summary: "Geopolitical tensions impact global energy markets",
    time: "2 hours ago",
    impact: "high", 
    sentiment: "mixed"
  }
];

export default function MarketPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  const formatPrice = (price: number) => `$${price.toLocaleString()}`;
  const formatChange = (change: number, percent: number) => {
    const sign = change >= 0 ? "+" : "";
    return `${sign}${change.toFixed(2)} (${sign}${percent.toFixed(2)}%)`;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-bull";
    if (change < 0) return "text-bear";
    return "text-neutral";
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "bg-danger text-danger-foreground";
      case "medium": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Market Analysis</h1>
            <p className="text-muted-foreground">Real-time market data and professional insights</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search symbols..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
            <Badge variant="outline" className="flex items-center space-x-1 animate-glow-pulse">
              <Activity className="h-3 w-3 text-success" />
              <span>Live Data</span>
            </Badge>
          </div>
        </div>

        {/* Market Indices Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">S&P 500</p>
                  <p className="text-2xl font-bold">4,547.21</p>
                  <p className="text-sm text-bull">+38.7 (+0.85%)</p>
                </div>
                <TrendingUp className="h-8 w-8 text-bull" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">NASDAQ</p>
                  <p className="text-2xl font-bold">14,180</p>
                  <p className="text-sm text-bull">+174.3 (+1.23%)</p>
                </div>
                <TrendingUp className="h-8 w-8 text-bull" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">DOW</p>
                  <p className="text-2xl font-bold">35,274</p>
                  <p className="text-sm text-bull">+147.8 (+0.42%)</p>
                </div>
                <TrendingUp className="h-8 w-8 text-bull" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">VIX</p>
                  <p className="text-2xl font-bold">18.34</p>
                  <p className="text-sm text-bear">-1.23 (-6.29%)</p>
                </div>
                <TrendingDown className="h-8 w-8 text-bear" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-muted">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="movers" className="flex items-center space-x-2">
              <Activity className="h-4 w-4" />
              <span>Top Movers</span>
            </TabsTrigger>
            <TabsTrigger value="sectors" className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span>Sectors</span>
            </TabsTrigger>
            <TabsTrigger value="news" className="flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span>Market News</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Chart Placeholder */}
              <Card className="financial-card">
                <CardHeader>
                  <CardTitle>S&P 500 Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-primary mx-auto mb-2" />
                      <p className="text-muted-foreground">Interactive Chart</p>
                      <p className="text-sm text-muted-foreground">Real-time market data visualization</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Market Summary */}
              <Card className="financial-card">
                <CardHeader>
                  <CardTitle>Market Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Total Market Cap</span>
                    <span className="font-semibold">$45.2T</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>24h Volume</span>
                    <span className="font-semibold">$234.7B</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Fear & Greed Index</span>
                    <Badge className="bg-success text-success-foreground">72 - Greed</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Active Stocks</span>
                    <span className="font-semibold">4,287</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="movers" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Gainers */}
              <Card className="financial-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-bull">
                    <TrendingUp className="h-5 w-5" />
                    <span>Top Gainers</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topGainers.map((stock) => (
                      <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-smooth cursor-pointer">
                        <div>
                          <p className="font-bold">{stock.symbol}</p>
                          <p className="text-sm text-muted-foreground">{stock.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{formatPrice(stock.price)}</p>
                          <p className="text-sm text-bull">{formatChange(stock.change, stock.changePercent)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Losers */}
              <Card className="financial-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-bear">
                    <TrendingDown className="h-5 w-5" />
                    <span>Top Losers</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topLosers.map((stock) => (
                      <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-smooth cursor-pointer">
                        <div>
                          <p className="font-bold">{stock.symbol}</p>
                          <p className="text-sm text-muted-foreground">{stock.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{formatPrice(stock.price)}</p>
                          <p className="text-sm text-bear">{formatChange(stock.change, stock.changePercent)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sectors" className="space-y-6">
            <Card className="financial-card">
              <CardHeader>
                <CardTitle>Sector Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sectors.map((sector) => (
                    <div key={sector.name} className="trading-card">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{sector.name}</p>
                        <p className={`font-bold ${sector.color}`}>
                          {sector.change >= 0 ? '+' : ''}{sector.change}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="news" className="space-y-6">
            <div className="space-y-4">
              {marketNews.map((news) => (
                <Card key={news.id} className="financial-card hover-lift cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-bold">{news.title}</h3>
                          <Badge className={getImpactColor(news.impact)}>
                            {news.impact} impact
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">{news.summary}</p>
                        <p className="text-sm text-muted-foreground">{news.time}</p>
                      </div>
                      <div className="ml-4">
                        {news.impact === "high" && <AlertTriangle className="h-5 w-5 text-danger" />}
                        {news.impact === "medium" && <Target className="h-5 w-5 text-warning" />}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

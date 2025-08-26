import { useState } from "react";
import { TrendingUp, TrendingDown, Activity, AlertCircle, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const marketData = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 182.50,
    change: 2.45,
    changePercent: 1.36,
    volume: "45.2M",
    sentiment: "bullish"
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    price: 248.73,
    change: -5.27,
    changePercent: -2.08,
    volume: "89.1M",
    sentiment: "bearish"
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    price: 498.32,
    change: 12.88,
    changePercent: 2.65,
    volume: "63.8M",
    sentiment: "bullish"
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    price: 378.85,
    change: 1.92,
    changePercent: 0.51,
    volume: "32.4M",
    sentiment: "neutral"
  }
];

const marketIndices = [
  { name: "S&P 500", value: "4,547.21", change: 0.85, symbol: "SPY" },
  { name: "NASDAQ", value: "14,180.25", change: 1.23, symbol: "QQQ" },
  { name: "DOW", value: "35,274.58", change: 0.42, symbol: "DIA" }
];

const aiSignals = [
  {
    id: 1,
    symbol: "AAPL",
    signal: "Strong Buy",
    confidence: 92,
    reason: "Bullish momentum with high volume",
    type: "bullish"
  },
  {
    id: 2,
    symbol: "TSLA",
    signal: "Hold",
    confidence: 68,
    reason: "Mixed signals, awaiting clarity",
    type: "neutral"
  },
  {
    id: 3,
    symbol: "NVDA",
    signal: "Buy",
    confidence: 87,
    reason: "AI sector growth continues",
    type: "bullish"
  }
];

export const MarketOverview = () => {
  const [activeTab, setActiveTab] = useState<"stocks" | "indices" | "signals">("stocks");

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

  const getSignalColor = (type: string) => {
    switch (type) {
      case "bullish": return "bg-success text-success-foreground";
      case "bearish": return "bg-danger text-danger-foreground";
      default: return "bg-warning text-warning-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Market Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Market Overview</h2>
          <p className="text-muted-foreground">Real-time market data and AI insights</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1 animate-glow-pulse">
            <Activity className="h-3 w-3 text-success" />
            <span>Live</span>
          </Badge>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
        {[
          { id: "stocks", label: "Stocks", icon: TrendingUp },
          { id: "indices", label: "Indices", icon: Activity },
          { id: "signals", label: "AI Signals", icon: Zap }
        ].map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab(tab.id as any)}
            className={`transition-smooth ${
              activeTab === tab.id 
                ? "gradient-primary text-white shadow-glow" 
                : "hover:bg-background"
            }`}
          >
            <tab.icon className="h-4 w-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "stocks" && (
        <div className="grid gap-4">
          {marketData.map((stock) => (
            <Card key={stock.symbol} className="financial-card hover-lift cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold">{stock.symbol}</h3>
                        <Badge variant="outline" className="text-xs">
                          {stock.sentiment}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{stock.name}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-xl font-bold">{formatPrice(stock.price)}</p>
                    <p className={`text-sm font-medium ${getChangeColor(stock.change)}`}>
                      {formatChange(stock.change, stock.changePercent)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-3 pt-3 border-t">
                  <span className="text-xs text-muted-foreground">
                    Volume: {stock.volume}
                  </span>
                  {stock.change >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-bull" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-bear" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "indices" && (
        <div className="grid gap-4">
          {marketIndices.map((index) => (
            <Card key={index.symbol} className="financial-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">{index.name}</h3>
                    <p className="text-sm text-muted-foreground">{index.symbol}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold">{index.value}</p>
                    <p className={`text-sm font-medium ${getChangeColor(index.change)}`}>
                      +{index.change.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "signals" && (
        <div className="space-y-4">
          {aiSignals.map((signal) => (
            <Card key={signal.id} className="financial-card">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-bold">{signal.symbol}</h3>
                      <Badge className={getSignalColor(signal.type)}>
                        {signal.signal}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{signal.reason}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Confidence</span>
                        <span className="font-medium">{signal.confidence}%</span>
                      </div>
                      <Progress value={signal.confidence} className="h-2" />
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" className="ml-4">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
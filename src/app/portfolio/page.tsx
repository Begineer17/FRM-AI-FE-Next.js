'use client'

import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  Plus,
  Eye,
  BarChart3,
  PieChart,
  DollarSign,
  Percent
} from "lucide-react";

export default function PortfolioPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Portfolio Management</h1>
            <p className="text-muted-foreground">Track your investments and optimize your portfolio performance</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Watch List
            </Button>
            <Button className="gradient-primary text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Investment
            </Button>
          </div>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">$125,847.32</p>
                  <p className="text-sm text-bull">+$8,247 (+7.02%)</p>
                </div>
                <DollarSign className="h-8 w-8 text-bull" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's P&L</p>
                  <p className="text-2xl font-bold">+$1,247.83</p>
                  <p className="text-sm text-bull">+0.99%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-bull" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Return</p>
                  <p className="text-2xl font-bold">+23.45%</p>
                  <p className="text-sm text-bull">Since inception</p>
                </div>
                <Percent className="h-8 w-8 text-bull" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Holdings</p>
                  <p className="text-2xl font-bold">23</p>
                  <p className="text-sm text-muted-foreground">Active positions</p>
                </div>
                <PieChart className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="holdings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-muted">
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="allocation">Allocation</TabsTrigger>
          </TabsList>

          <TabsContent value="holdings">
            <Card className="financial-card">
              <CardHeader>
                <CardTitle>Current Holdings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { symbol: "AAPL", name: "Apple Inc", shares: 50, price: 182.50, value: 9125, change: 2.45, changePercent: 1.36 },
                    { symbol: "MSFT", name: "Microsoft Corp", shares: 25, price: 378.85, value: 9471, change: 4.92, changePercent: 1.31 },
                    { symbol: "NVDA", name: "NVIDIA Corp", shares: 15, price: 498.32, value: 7475, change: 12.88, changePercent: 2.65 },
                    { symbol: "GOOGL", name: "Alphabet Inc", shares: 30, price: 138.54, value: 4156, change: -1.89, changePercent: -1.34 },
                  ].map((stock) => (
                    <div key={stock.symbol} className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-smooth">
                      <div className="flex items-center space-x-4">
                        <div>
                          <p className="font-bold">{stock.symbol}</p>
                          <p className="text-sm text-muted-foreground">{stock.name}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-8 text-right">
                        <div>
                          <p className="text-sm text-muted-foreground">Shares</p>
                          <p className="font-medium">{stock.shares}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Price</p>
                          <p className="font-medium">${stock.price.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Value</p>
                          <p className="font-medium">${stock.value.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Change</p>
                          <p className={`font-medium ${stock.change >= 0 ? 'text-bull' : 'text-bear'}`}>
                            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance">
            <Card className="financial-card">
              <CardHeader>
                <CardTitle>Performance Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground">Portfolio Performance Chart</p>
                    <p className="text-sm text-muted-foreground">Track your investment performance over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="allocation">
            <Card className="financial-card">
              <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <PieChart className="h-12 w-12 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground">Asset Allocation Chart</p>
                    <p className="text-sm text-muted-foreground">Visualize your portfolio distribution</p>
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

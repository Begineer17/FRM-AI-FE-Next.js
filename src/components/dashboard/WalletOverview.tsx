"use client";

import { useState } from "react";
import { Wallet, TrendingUp, TrendingDown, Eye, EyeOff, Send, Plus, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const recentTransactions = [
  {
    id: 1,
    type: "received",
    amount: 500,
    description: "Portfolio Analysis Package",
    timestamp: "2 hours ago",
    status: "completed"
  },
  {
    id: 2,
    type: "sent",
    amount: 250,
    description: "AI Trading Signals",
    timestamp: "1 day ago",
    status: "completed"
  },
  {
    id: 3,
    type: "earned",
    amount: 100,
    description: "Social Engagement Reward",
    timestamp: "2 days ago",
    status: "completed"
  }
];

export const WalletOverview = () => {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [currentBalance] = useState(12450.00);
  const [lockedBalance] = useState(1200.00);
  const [monthlyEarned] = useState(2340.00);
  const [monthlySpent] = useState(890.00);

  const availableBalance = currentBalance - lockedBalance;
  const netChange = monthlyEarned - monthlySpent;
  const changePercentage = ((netChange / currentBalance) * 100).toFixed(2);

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "received":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "sent":
        return <TrendingDown className="h-4 w-4 text-danger" />;
      case "earned":
        return <Plus className="h-4 w-4 text-success" />;
      default:
        return <Wallet className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const formatAmount = (amount: number, hideValue = false) => {
    if (hideValue) return "••••••";
    return `${amount.toLocaleString()} FRM`;
  };

  return (
    <div className="space-y-6">
      {/* Main Balance Card */}
      <Card className="financial-card bg-gradient-to-br from-primary to-primary-glow text-white">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-white">
              <Wallet className="h-5 w-5" />
              <span>FRM Wallet</span>
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setBalanceVisible(!balanceVisible)}
              className="text-white hover:bg-white/20"
            >
              {balanceVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-white/80">Total Balance</p>
              <p className="text-3xl font-bold text-white">
                {formatAmount(currentBalance, !balanceVisible)}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {netChange >= 0 ? '+' : ''}{changePercentage}%
                </Badge>
                <span className="text-sm text-white/80">this month</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-white/60">Available</p>
                <p className="font-semibold text-white">
                  {formatAmount(availableBalance, !balanceVisible)}
                </p>
              </div>
              <div>
                <p className="text-xs text-white/60">Locked</p>
                <p className="font-semibold text-white">
                  {formatAmount(lockedBalance, !balanceVisible)}
                </p>
              </div>
            </div>

            <div className="flex space-x-2 pt-2">
              <Button variant="secondary" size="sm" className="flex-1">
                <Send className="h-4 w-4 mr-2" />
                Send
              </Button>
              <Button variant="secondary" size="sm" className="flex-1">
                <Plus className="h-4 w-4 mr-2" />
                Buy FRM
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="financial-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-success">Monthly Earned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-success">
                +{formatAmount(monthlyEarned, !balanceVisible)}
              </p>
              <Progress value={75} className="h-2" />
              <p className="text-xs text-muted-foreground">75% of monthly goal</p>
            </div>
          </CardContent>
        </Card>

        <Card className="financial-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-danger">Monthly Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-danger">
                -{formatAmount(monthlySpent, !balanceVisible)}
              </p>
              <Progress value={35} className="h-2" />
              <p className="text-xs text-muted-foreground">35% of monthly budget</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="financial-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <History className="h-5 w-5" />
              <span>Recent Transactions</span>
            </CardTitle>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-smooth">
                <div className="flex items-center space-x-3">
                  {getTransactionIcon(transaction.type)}
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <p className="text-sm text-muted-foreground">{transaction.timestamp}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'sent' ? 'text-danger' : 'text-success'
                  }`}>
                    {transaction.type === 'sent' ? '-' : '+'}
                    {formatAmount(transaction.amount, !balanceVisible)}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
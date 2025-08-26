'use client'

import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Send,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet as WalletIcon,
  CreditCard,
  History
} from "lucide-react";

export default function WalletPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Wallet Management</h1>
            <p className="text-muted-foreground">Manage your funds and transaction history</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <ArrowDownLeft className="h-4 w-4 mr-2" />
              Deposit
            </Button>
            <Button variant="outline">
              <ArrowUpRight className="h-4 w-4 mr-2" />
              Withdraw
            </Button>
            <Button className="gradient-primary text-white">
              <Send className="h-4 w-4 mr-2" />
              Transfer
            </Button>
          </div>
        </div>

        {/* Wallet Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Balance</p>
                  <p className="text-2xl font-bold">$48,247.82</p>
                  <p className="text-sm text-bull">Available</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Buying Power</p>
                  <p className="text-2xl font-bold">$12,500.00</p>
                  <p className="text-sm text-bull">Ready to invest</p>
                </div>
                <TrendingUp className="h-8 w-8 text-bull" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">$1,247.50</p>
                  <p className="text-sm text-warning">Processing</p>
                </div>
                <History className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Credit Line</p>
                  <p className="text-2xl font-bold">$25,000.00</p>
                  <p className="text-sm text-muted-foreground">Available</p>
                </div>
                <CreditCard className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="financial-card">
          <CardHeader>
            <CardTitle>Quick Transfer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Amount</label>
                <Input placeholder="$0.00" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">To Account</label>
                <Input placeholder="Account number or email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Action</label>
                <Button className="w-full gradient-primary text-white">
                  <Send className="h-4 w-4 mr-2" />
                  Send Money
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="financial-card">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: "deposit", amount: 5000, description: "Bank Transfer", date: "2 hours ago", status: "completed" },
                { type: "buy", amount: -2547.83, description: "AAPL - 50 shares", date: "1 day ago", status: "completed" },
                { type: "sell", amount: 3245.67, description: "TSLA - 25 shares", date: "2 days ago", status: "completed" },
                { type: "withdraw", amount: -1000, description: "Bank Withdrawal", date: "3 days ago", status: "pending" },
              ].map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-smooth">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg ${
                      transaction.type === 'deposit' ? 'bg-bull' :
                      transaction.type === 'sell' ? 'bg-bull' :
                      transaction.type === 'buy' ? 'bg-primary' :
                      'bg-bear'
                    }`}>
                      {transaction.type === 'deposit' && <ArrowDownLeft className="h-4 w-4 text-white" />}
                      {transaction.type === 'sell' && <TrendingUp className="h-4 w-4 text-white" />}
                      {transaction.type === 'buy' && <TrendingDown className="h-4 w-4 text-white" />}
                      {transaction.type === 'withdraw' && <ArrowUpRight className="h-4 w-4 text-white" />}
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${transaction.amount > 0 ? 'text-bull' : 'text-bear'}`}>
                      {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

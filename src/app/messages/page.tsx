"use client";

import { useState } from "react";
import { Search, Phone, Video, Info, Mic, Image, Send, MoreHorizontal, Bell, BellOff, Shield, FileText, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Messages | FRM-AI",
  description: "Stay connected with other traders and manage your conversations on FRM-AI.",
};

const conversations = [
  { 
    id: 1, 
    name: "Alex Thompson", 
    username: "@alextrader",
    message: "Great analysis on TSLA! The breakout pattern looks promising 📈", 
    time: "2m", 
    unread: true,
    avatar: "/api/placeholder/40/40",
    lastActive: "Hoạt động 2 phút trước"
  },
  { 
    id: 2, 
    name: "Sarah Chen", 
    username: "@sarahanalyst", 
    message: "What do you think about NVDA earnings?", 
    time: "1h", 
    unread: false,
    avatar: "/api/placeholder/40/40",
    lastActive: "Hoạt động 1 giờ trước"
  },
  { 
    id: 3, 
    name: "Mike Rodriguez", 
    username: "@mikefinance",
    message: "Market looking volatile today, be careful with positions", 
    time: "3h", 
    unread: true,
    avatar: "/api/placeholder/40/40",
    lastActive: "Hoạt động 3 giờ trước"
  },
  { 
    id: 4, 
    name: "Trading Group", 
    username: "@tradingpro",
    message: "New market update available - check the analysis", 
    time: "1d", 
    unread: false,
    avatar: "/api/placeholder/40/40",
    lastActive: "Hoạt động 1 ngày trước"
  },
  { 
    id: 5, 
    name: "Crypto King", 
    username: "@cryptoking",
    message: "BTC is breaking resistance! 🚀", 
    time: "2d", 
    unread: false,
    avatar: "/api/placeholder/40/40",
    lastActive: "Hoạt động 2 ngày trước"
  }
];

const chatMessages = [
  { id: 1, sender: "other", message: "Hey! Did you see the TSLA analysis I posted?", time: "08:41", type: "text" },
  { id: 2, sender: "me", message: "Yes! The breakout pattern looks really promising. I'm thinking of taking a position.", time: "08:43", type: "text" },
  { id: 3, sender: "other", message: "Same here. The volume confirmation is what convinced me.", time: "08:45", type: "text" },
  { id: 4, sender: "me", message: "Exactly! Plus the earnings catalyst next week could be huge 📈", time: "08:47", type: "text" },
  { id: 5, sender: "other", message: "Here's the chart I was looking at:", time: "08:48", type: "text" },
  { id: 6, sender: "other", message: "", time: "08:48", type: "image", images: ["/api/placeholder/200/150"] },
  { id: 7, sender: "me", message: "Perfect! That's exactly what I was seeing too. Thanks for sharing!", time: "08:50", type: "text" },
];

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen bg-background flex">
      {/* Left Sidebar - Conversations List */}
      <div className="w-80 border-r border-border bg-white flex flex-col">
        {/* Search Header */}
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm trên Messenger"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted/30 border-0 rounded-full"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedConversation.id === conversation.id 
                    ? 'bg-primary/10' 
                    : 'hover:bg-muted/50'
                }`}
              >
                <div className="relative">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={conversation.avatar} alt={conversation.name} />
                    <AvatarFallback className="bg-gradient-to-r from-primary to-primary-glow text-white">
                      {conversation.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {conversation.unread && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="font-semibold truncate">{conversation.name}</p>
                    <span className="text-xs text-muted-foreground">{conversation.time}</span>
                  </div>
                  <p className={`text-sm truncate ${conversation.unread ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
                    {conversation.message}
                  </p>
                </div>
                {conversation.unread && (
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center - Chat Window */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.name} />
              <AvatarFallback className="bg-gradient-to-r from-primary to-primary-glow text-white">
                {selectedConversation.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{selectedConversation.name}</h3>
              <p className="text-sm text-muted-foreground">{selectedConversation.lastActive}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Video className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Info className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md ${message.sender === 'me' ? 'order-2' : 'order-1'}`}>
                {message.type === 'text' ? (
                  <div className={`p-3 rounded-2xl ${
                    message.sender === 'me' 
                      ? 'bg-primary text-primary-foreground ml-auto' 
                      : 'bg-muted'
                  }`}>
                    <p>{message.message}</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {message.images?.map((img, idx) => (
                      <img key={idx} src={img} alt="Shared image" className="rounded-lg max-w-full" />
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-1 text-center">{message.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Mic className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Image className="h-5 w-5" />
            </Button>
            <div className="flex-1 relative">
              <Input
                placeholder="Aa"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="rounded-full bg-muted/30 border-0 pr-12"
              />
              <Button 
                size="icon" 
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full h-8 w-8"
                disabled={!newMessage.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Chat Info */}
      <div className="w-80 border-l border-border bg-white flex flex-col overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Profile Section */}
          <div className="text-center">
            <Avatar className="h-20 w-20 mx-auto mb-4">
              <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.name} />
              <AvatarFallback className="bg-gradient-to-r from-primary to-primary-glow text-white text-lg">
                {selectedConversation.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <h3 className="font-semibold text-lg">{selectedConversation.name}</h3>
            <p className="text-muted-foreground">{selectedConversation.username}</p>
            <p className="text-sm text-muted-foreground mt-1">{selectedConversation.lastActive}</p>
            <Badge variant="secondary" className="mt-2">
              <Shield className="h-3 w-3 mr-1" />
              Được mã hóa đầu cuối
            </Badge>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <User className="h-4 w-4 mr-3" />
              Trang cá nhân
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <BellOff className="h-4 w-4 mr-3" />
              Tắt thông báo
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Search className="h-4 w-4 mr-3" />
              Tìm kiếm trong đoạn chat
            </Button>
          </div>

          {/* Chat Info Sections */}
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Thông tin về đoạn chat</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Bắt đầu cuộc trò chuyện: 15/08/2024</p>
                <p>Tin nhắn: 127</p>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Tùy chỉnh đoạn chat</h4>
              <Button variant="outline" size="sm" className="w-full">
                <Settings className="h-4 w-4 mr-2" />
                Cài đặt
              </Button>
            </div>

            <div>
              <h4 className="font-medium mb-2">File phương tiện & file</h4>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-muted rounded-lg"></div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-2">
                <FileText className="h-4 w-4 mr-2" />
                Xem tất cả file
              </Button>
            </div>

            <div>
              <h4 className="font-medium mb-2">Quyền riêng tư và hỗ trợ</h4>
              <div className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
                  Chặn
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
                  Báo cáo
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
                  Xóa cuộc trò chuyện
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ImageIcon, Smile, TrendingUp, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const PostComposer = () => {
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const suggestedTags = ["TSLA", "NVDA", "AAPL", "BTC", "SPY", "QQQ"];

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handlePost = () => {
    if (content.trim()) {
      // Post logic here
      setContent("");
      setSelectedTags([]);
    }
  };

  return (
    <div className="financial-card rounded-2xl p-6 mb-6">
      <div className="flex space-x-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src="/api/placeholder/48/48" alt="Your avatar" />
          <AvatarFallback className="gradient-primary text-white">
            You
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 space-y-4">
          <Textarea
            placeholder="What's happening in the markets?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[120px] border-none resize-none text-lg placeholder:text-muted-foreground focus-visible:ring-0 p-0"
          />

          {/* Tag Suggestions */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Popular tags:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => toggleTag(tag)}
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                <ImageIcon className="h-5 w-5 mr-2" />
                Photo
              </Button>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                <TrendingUp className="h-5 w-5 mr-2" />
                Chart
              </Button>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                <Smile className="h-5 w-5 mr-2" />
                Emoji
              </Button>
            </div>

            <Button
              onClick={handlePost}
              disabled={!content.trim()}
              className="gradient-primary text-white rounded-full px-6"
            >
              <Send className="h-4 w-4 mr-2" />
              Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
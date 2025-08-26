"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share, Bookmark, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const mockPosts = [
	{
		id: 1,
		author: {
			name: "Alex Thompson",
			avatar: "/api/placeholder/40/40",
			username: "@alextrader",
			verified: true,
		},
		content:
			"📈 TSLA showing strong bullish momentum! Just broke through the 200 EMA with massive volume. Target: $280. What's your take on this breakout?",
		timestamp: "2 hours ago",
		likes: 127,
		comments: 23,
		shares: 15,
		tags: ["TSLA", "Breakout", "Bullish"],
		sentiment: "bullish",
	},
	{
		id: 2,
		author: {
			name: "Sarah Chen",
			avatar: "/api/placeholder/40/40",
			username: "@sarahanalyst",
			verified: true,
		},
		content:
			"🔍 Deep dive into $NVDA earnings: Revenue beat expectations by 12%, but guidance seems conservative. AI chip demand remains strong, but competition is heating up. Long-term bullish, short-term consolidation expected.",
		timestamp: "4 hours ago",
		likes: 89,
		comments: 31,
		shares: 22,
		tags: ["NVDA", "Earnings", "Analysis"],
		sentiment: "neutral",
	},
	{
		id: 3,
		author: {
			name: "Michael Rodriguez",
			avatar: "/api/placeholder/40/40",
			username: "@mikefinance",
			verified: false,
		},
		content:
			"⚠️ Market volatility increasing. VIX is spiking and we're seeing unusual options activity. Consider reducing leverage and hedging positions. Better safe than sorry in this environment.",
		timestamp: "6 hours ago",
		likes: 156,
		comments: 45,
		shares: 38,
		tags: ["VIX", "Risk", "Hedging"],
		sentiment: "bearish",
	},
];

export const SocialFeed = () => {
	const [likedPosts, setLikedPosts] = useState<number[]>([]);
	const [savedPosts, setSavedPosts] = useState<number[]>([]);

	const handleLike = (postId: number) => {
		setLikedPosts((prev) =>
			prev.includes(postId)
				? prev.filter((id) => id !== postId)
				: [...prev, postId]
		);
	};

	const handleSave = (postId: number) => {
		setSavedPosts((prev) =>
			prev.includes(postId)
				? prev.filter((id) => id !== postId)
				: [...prev, postId]
		);
	};

	const getSentimentBg = (sentiment: string) => {
		switch (sentiment) {
			case "bullish":
				return "bg-success/10 text-success";
			case "bearish":
				return "bg-danger/10 text-danger";
			default:
				return "bg-muted/50 text-muted-foreground";
		}
	};

	return (
		<div className="space-y-0">
			{/* Posts */}
			<div className="space-y-4">
				{mockPosts.map((post) => (
					<div
						key={post.id}
						className="financial-card rounded-2xl p-6 hover:shadow-elegant transition-all duration-300"
					>
						{/* Post Header */}
						<div className="flex items-start justify-between mb-4">
							<div className="flex items-center space-x-3">
								<Avatar className="h-12 w-12 ring-2 ring-primary/20">
									<AvatarImage
										src={post.author.avatar}
										alt={post.author.name}
									/>
									<AvatarFallback className="gradient-primary text-white">
										{post.author.name
											.split(" ")
											.map((n) => n[0])
											.join("")}
									</AvatarFallback>
								</Avatar>
								<div>
									<div className="flex items-center space-x-2">
										<h4 className="font-bold">{post.author.name}</h4>
										{post.author.verified && (
											<div className="h-5 w-5 rounded-full gradient-primary flex items-center justify-center">
												<div className="h-2 w-2 rounded-full bg-white" />
											</div>
										)}
										<Badge
											className={getSentimentBg(post.sentiment)}
											variant="secondary"
										>
											{
												post.sentiment.charAt(0).toUpperCase() +
												post.sentiment.slice(1)
											}
										</Badge>
									</div>
									<p className="text-sm text-muted-foreground">
										{post.author.username} • {post.timestamp}
									</p>
								</div>
							</div>
							<Button
								variant="ghost"
								size="sm"
								className="rounded-full"
							>
								•••
							</Button>
						</div>

						{/* Post Content */}
						<div className="mb-4">
							<p className="text-foreground leading-relaxed text-lg mb-4">
								{post.content}
							</p>

							{/* Tags */}
							<div className="flex flex-wrap gap-2">
								{post.tags.map((tag) => (
									<Badge
										key={tag}
										variant="outline"
										className="rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth cursor-pointer"
									>
										#{tag}
									</Badge>
								))}
							</div>
						</div>

						{/* Post Actions */}
						<div className="flex items-center justify-between pt-4 border-t border-border/40">
							<div className="flex items-center space-x-6">
								<Button
									variant="ghost"
									size="sm"
									className={`rounded-full transition-all duration-200 ${
										likedPosts.includes(post.id)
											? "text-danger hover:text-danger hover:bg-danger/10"
											: "hover:text-danger hover:bg-danger/10"
									}`}
									onClick={() => handleLike(post.id)}
								>
									<Heart
										className={`h-5 w-5 mr-2 ${
											likedPosts.includes(post.id) ? "fill-current" : ""
										}`}
									/>
									{post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
								</Button>

								<Button
									variant="ghost"
									size="sm"
									className="rounded-full hover:text-primary hover:bg-primary/10 transition-all duration-200"
								>
									<MessageCircle className="h-5 w-5 mr-2" />
									{post.comments}
								</Button>

								<Button
									variant="ghost"
									size="sm"
									className="rounded-full hover:text-primary hover:bg-primary/10 transition-all duration-200"
								>
									<Share className="h-5 w-5 mr-2" />
									{post.shares}
								</Button>
							</div>

							<Button
								variant="ghost"
								size="sm"
								className={`rounded-full transition-all duration-200 ${
									savedPosts.includes(post.id)
										? "text-primary hover:bg-primary/10"
										: "hover:text-primary hover:bg-primary/10"
								}`}
								onClick={() => handleSave(post.id)}
							>
								<Bookmark
									className={`h-5 w-5 ${
										savedPosts.includes(post.id) ? "fill-current" : ""
									}`}
								/>
							</Button>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};
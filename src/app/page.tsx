import { Layout } from "@/components/layout/Layout";
import { SocialFeed } from "@/components/dashboard/SocialFeed";
import { PostComposer } from "@/components/social/PostComposer";
import { StoryBar } from "@/components/social/StoryBar";

export default function HomePage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Stories Section */}
        <StoryBar />
        
        {/* Post Composer */}
        <PostComposer />
        
        {/* Social Feed */}
        <SocialFeed />
      </div>
    </Layout>
  );
}

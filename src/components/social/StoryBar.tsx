import { Plus } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const stories = [
  { id: "add", name: "Your Story", avatar: "/api/placeholder/60/60", isAdd: true },
  { id: 1, name: "Alex", avatar: "/api/placeholder/60/60", hasStory: true },
  { id: 2, name: "Sarah", avatar: "/api/placeholder/60/60", hasStory: true },
  { id: 3, name: "Mike", avatar: "/api/placeholder/60/60", hasStory: true },
  { id: 4, name: "Emma", avatar: "/api/placeholder/60/60", hasStory: true },
  { id: 5, name: "John", avatar: "/api/placeholder/60/60", hasStory: true },
];

export const StoryBar = () => {
  return (
    <div className="financial-card rounded-2xl p-4 mb-6">
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center space-y-2 min-w-[70px] cursor-pointer group">
            <div className={`relative ${story.isAdd ? 'ring-2 ring-dashed ring-primary' : 'ring-2 ring-gradient-primary'} rounded-full p-1`}>
              <Avatar className="h-16 w-16">
                <AvatarImage src={story.avatar} alt={story.name} />
                <AvatarFallback className="gradient-primary text-white">
                  {story.name[0]}
                </AvatarFallback>
              </Avatar>
              {story.isAdd && (
                <div className="absolute bottom-0 right-0 h-6 w-6 bg-primary rounded-full flex items-center justify-center">
                  <Plus className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
            <span className="text-xs font-medium text-center group-hover:text-primary transition-smooth">
              {story.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
import VideoGrid from "@/components/video/VideoGrid";
import { Video } from "@/components/video/VideoCard";

const MOCK_VIDEOS: Video[] = [
  { id: "1", title: "Mastering Midjourney Prompts in 10 Minutes", thumbnail: "https://images.unsplash.com/photo-1620712948343-0008eccfc75c?w=600&h=340&fit=crop", channelName: "AI Creative", channelAvatar: "https://i.pravatar.cc/150?u=ai1", views: "1.2M views", publishedAt: "2 days ago", duration: "10:24" },
  { id: "2", title: "Next.js 15 Full Course 2026 | Build a YouTube Clone", thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=340&fit=crop", channelName: "Code Master", channelAvatar: "https://i.pravatar.cc/150?u=code", views: "450K views", publishedAt: "1 week ago", duration: "2:45:10" },
  { id: "3", title: "ChatGPT Super Prompts for Developers", thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=340&fit=crop", channelName: "DevTips", channelAvatar: "https://i.pravatar.cc/150?u=dev", views: "890K views", publishedAt: "3 weeks ago", duration: "15:30" },
  { id: "4", title: "Why I stopped using Redux for Zustand", thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=340&fit=crop", channelName: "Frontend Daily", channelAvatar: "https://i.pravatar.cc/150?u=react", views: "125K views", publishedAt: "5 hours ago", duration: "08:15" },
  { id: "5", title: "Top 5 AI Game Assets Generation Workflows", thumbnail: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&h=340&fit=crop", channelName: "GameDev AI", channelAvatar: "https://i.pravatar.cc/150?u=game", views: "340K views", publishedAt: "1 month ago", duration: "24:50" },
  { id: "6", title: "I built a viral app in 24 hours", thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=340&fit=crop", channelName: "Indie Hacker", channelAvatar: "https://i.pravatar.cc/150?u=indie", views: "2.1M views", publishedAt: "4 days ago", duration: "18:22" },
  { id: "7", title: "Stable Diffusion 3 Setup Guide", thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=340&fit=crop", channelName: "AI Studio", channelAvatar: "https://i.pravatar.cc/150?u=ai2", views: "56K views", publishedAt: "10 hours ago", duration: "12:40" },
  { id: "8", title: "CSS Grid is actually easier than Flexbox", thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&h=340&fit=crop", channelName: "Design Code", channelAvatar: "https://i.pravatar.cc/150?u=design", views: "980K views", publishedAt: "1 year ago", duration: "09:55" },
  { id: "9", title: "Create realistic UI Mockups using AI", thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&h=340&fit=crop", channelName: "UI/UX Pro", channelAvatar: "https://i.pravatar.cc/150?u=ui", views: "220K views", publishedAt: "6 days ago", duration: "14:15" },
  { id: "10", title: "Cursor Tutorial - Advanced AI Coding", thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=340&fit=crop", channelName: "Code Master", channelAvatar: "https://i.pravatar.cc/150?u=code", views: "85K views", publishedAt: "1 day ago", duration: "42:00" },
];

export default function Home() {
  const categories = ["All", "Gaming", "Music", "React", "Next.js", "AI Prompts", "Live", "Thoughts", "Recently uploaded"];

  return (
    <div className="w-full">
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button 
            key={cat} 
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              cat === 'All' ? 'bg-white text-black' : 'bg-secondary hover:bg-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <VideoGrid videos={MOCK_VIDEOS} />
    </div>
  );
}

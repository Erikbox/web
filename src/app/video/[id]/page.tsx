import VideoPlayer from "@/components/video/VideoPlayer";
import PromptPanel from "@/components/prompt/PromptPanel";
import CommentSection from "@/components/interaction/CommentSection";
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal } from "lucide-react";

export default async function VideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto pb-4">
      {/* Main Content */}
      <div className="flex-1 lg:w-[70%]">
        <VideoPlayer id={id} />
        
        <div className="mt-4">
          <h1 className="text-xl font-bold">Mock Video Title for Video {id} - Tutorial & Prompts</h1>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden">
                   <img src="https://i.pravatar.cc/150?u=dev" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Channel Name</h3>
                  <p className="text-xs text-gray-400">1.2M subscribers</p>
                </div>
              </div>
              <button className="bg-white text-black px-4 py-1.5 flex items-center font-medium rounded-full text-sm ml-2 cursor-pointer hover:bg-gray-200">
                Subscribe
              </button>
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 sm:pb-0">
              <div className="flex bg-secondary rounded-full items-center">
                <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/10 rounded-l-full cursor-pointer transition-colors border-r border-white/10">
                  <ThumbsUp size={18} /> <span className="text-sm font-medium">10K</span>
                </button>
                <button className="px-3 py-1.5 hover:bg-white/10 rounded-r-full cursor-pointer transition-colors">
                  <ThumbsDown size={18} />
                </button>
              </div>
              <button className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer text-sm font-medium">
                <Share2 size={18} /> Share
              </button>
              <button className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer hidden md:flex text-sm font-medium">
                <Download size={18} /> Download
              </button>
              <button className="bg-secondary p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
          
          <div className="bg-secondary/50 mt-4 rounded-xl p-3 text-sm border border-border/50">
            <div className="font-semibold mb-1">100K views  •  1 day ago</div>
            <p>This is a mock description for the selected video. Here we talk about various technologies and how to prompt AI easily and effectively.</p>
          </div>
          
          {/* Prompt Feature! */}
          <PromptPanel videoId={id} />
          
          <CommentSection />
        </div>
      </div>
      
      {/* Recommended Sidebar */}
      <div className="lg:w-[30%] flex flex-col gap-3">
        {[1,2,3,4,5,6,7].map((vid) => (
          <div key={vid} className="flex gap-2 group cursor-pointer hover:bg-secondary/30 p-1.5 rounded-lg transition-colors">
            <div className="w-40 aspect-video bg-secondary rounded-lg flex-shrink-0 relative overflow-hidden">
               <img src={`https://images.unsplash.com/photo-${1500000000000+vid*10000}?w=200&h=110&fit=crop`} alt="thumbnail" className="w-full h-full object-cover opacity-60" />
               <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1 rounded font-medium">10:00</div>
            </div>
            <div className="flex flex-col py-0.5">
              <h4 className="text-sm font-medium line-clamp-2 leading-tight group-hover:text-[#3ea6ff]">Recommended Video Title - Part {vid}</h4>
              <p className="text-xs text-gray-400 mt-1">Channel Name</p>
              <p className="text-xs text-gray-400">100K views • 1 day ago</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

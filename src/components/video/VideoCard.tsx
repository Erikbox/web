import Link from 'next/link';
import { MoreVertical } from 'lucide-react';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  publishedAt: string;
  duration: string;
}

export default function VideoCard({ video }: { video: Video }) {
  return (
    <div className="flex flex-col gap-2 group cursor-pointer w-full">
      <Link href={`/video/${video.id}`} className="relative aspect-video rounded-xl overflow-hidden bg-secondary">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200" 
          loading="lazy"
        />
        <div className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
          {video.duration}
        </div>
      </Link>
      <div className="flex gap-3 pr-6 relative mt-2">
        <img src={video.channelAvatar} alt={video.channelName} className="w-9 h-9 rounded-full object-cover mt-0.5 bg-secondary" />
        <div className="flex flex-col">
          <Link href={`/video/${video.id}`}>
            <h3 className="text-sm font-semibold line-clamp-2 leading-tight group-hover:text-[#3ea6ff]">{video.title}</h3>
          </Link>
          <div className="text-[13px] text-gray-400 mt-1 flex flex-col">
            <span className="hover:text-white transition-colors">{video.channelName}</span>
            <span>{video.views} • {video.publishedAt}</span>
          </div>
        </div>
        <button className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 p-1.5 hover:bg-secondary rounded-full cursor-pointer transition-opacity">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}

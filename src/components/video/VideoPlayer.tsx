export default function VideoPlayer({ id }: { id: string }) {
  // A simple placeholder video player
  return (
    <div className="w-full aspect-video bg-black rounded-xl overflow-hidden relative group">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 bg-primary/90 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
          <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-center bg-black/60 px-4 py-2 rounded-lg backdrop-blur-sm">
        <span>Mock Video Player (ID: {id})</span>
        <span>24:50</span>
      </div>
    </div>
  );
}

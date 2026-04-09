'use client';
import { useState } from 'react';

export default function CommentSection() {
  const [comments, setComments] = useState([{ id: 1, user: "React Master", text: "Great video and prompt combo!", time: "2 hours ago" }]);
  const [input, setInput] = useState("");

  const addComment = () => {
    if(!input.trim()) return;
    setComments([{ id: Date.now(), user: "Current User", text: input, time: "Just now" }, ...comments]);
    setInput("");
  };

  return (
    <div className="mt-6">
      <h3 className="font-bold text-lg mb-4">{comments.length} Comments</h3>
      <div className="flex gap-4 mb-6">
        <div className="w-10 h-10 rounded-full bg-secondary flex-shrink-0"></div>
        <div className="flex-1 flex flex-col items-end gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a comment..." 
            className="w-full bg-transparent border-b border-border outline-none py-1 focus:border-white transition-colors text-sm"
          />
          {input && (
            <div className="flex gap-2">
              <button onClick={() => setInput("")} className="px-4 py-1.5 text-sm font-medium hover:bg-secondary rounded-full transition-colors cursor-pointer">Cancel</button>
              <button onClick={addComment} className="px-4 py-1.5 bg-[#3ea6ff] text-black text-sm font-medium hover:bg-[#65b8ff] rounded-full transition-colors cursor-pointer">Comment</button>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-secondary flex-shrink-0"></div>
             <div>
               <div className="flex items-center gap-2 mb-1">
                 <span className="font-semibold text-sm">{comment.user}</span>
                 <span className="text-xs text-gray-400">{comment.time}</span>
               </div>
               <p className="text-sm">{comment.text}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

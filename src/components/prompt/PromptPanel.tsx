'use client';
import { useState } from 'react';
import { Copy, Check, Save } from 'lucide-react';

export default function PromptPanel({ videoId }: { videoId: string }) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const mockPrompt = `Act as a Senior Next.js Developer. I want you to build an application for me.
The tech stack must be:
- Next.js 15 (App Router)
- TailwindCSS
- TypeScript
- Firebase
Please structure the codebase cleanly into components, hooks, services. [Context: Video ${videoId}]`;

  const copyPrompt = () => {
    navigator.clipboard.writeText(mockPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-secondary/50 rounded-xl p-4 border border-border mt-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-3 gap-3">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          ✨ Featured Prompt
          <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full whitespace-nowrap">Coding</span>
        </h3>
        <div className="flex gap-2 self-end sm:self-auto">
          <button 
            onClick={() => setSaved(!saved)} 
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer border border-border hover:bg-secondary ${saved ? 'bg-green-500/10 text-green-400 border-green-500/20' : ''}`}
          >
            <Save size={16} /> {saved ? 'Saved' : 'Save'}
          </button>
          <button 
            onClick={copyPrompt} 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-white text-black hover:bg-gray-200 transition-colors cursor-pointer"
          >
            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="bg-black/40 rounded-lg p-4 relative font-mono text-sm text-gray-300 leading-relaxed overflow-x-auto border border-border/50 custom-scrollbar">
        <pre className="whitespace-pre-wrap font-inherit">{mockPrompt}</pre>
      </div>
    </div>
  );
}

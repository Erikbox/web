'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, Search, User, Bell, Video } from 'lucide-react';
import AuthModal from '../auth/AuthModal';

export default function Header() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-14 bg-background border-b border-border z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-secondary rounded-full transition-colors cursor-pointer">
            <Menu size={24} />
          </button>
          <Link href="/" className="flex items-center gap-1 font-bold text-xl tracking-tight">
            <div className="bg-primary text-white p-1 rounded-md flex items-center justify-center">
              <Video size={20} />
            </div>
            <span className="hidden sm:block">YouPrompt</span>
          </Link>
        </div>

        <div className="flex-1 max-w-2xl px-4 flex">
          <div className="flex w-full bg-background border border-border rounded-full overflow-hidden focus-within:border-[#3ea6ff] focus-within:ml-0 ml-0 transition-all">
            <div className="hidden md:flex items-center pl-4 pr-2 text-gray-400">
              <Search size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Search videos & prompts..." 
              className="w-full bg-transparent px-4 md:px-2 py-2 outline-none text-foreground placeholder-gray-400"
            />
            <button className="bg-secondary px-5 py-2 hover:bg-opacity-80 transition-colors border-l border-border cursor-pointer flex items-center justify-center">
              <Search size={20} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-secondary rounded-full transition-colors cursor-pointer hidden sm:block">
            <Bell size={24} />
          </button>
          <button onClick={() => setIsAuthOpen(true)} className="p-2 hover:bg-secondary rounded-full transition-colors ml-2 bg-secondary/50 cursor-pointer flex items-center gap-2 px-3">
            <User size={20} />
            <span className="text-sm font-medium hidden sm:block border-l border-border pl-2 border-r-0">Sign In</span>
          </button>
        </div>
      </header>
      
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}

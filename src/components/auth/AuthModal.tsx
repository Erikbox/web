'use client';
import { useState } from 'react';
import { X, Mail, Lock } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center backdrop-blur-sm p-4">
      <div className="bg-[#272727] w-full max-w-md rounded-2xl overflow-hidden border border-border shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors cursor-pointer p-1 rounded-full hover:bg-white/10">
          <X size={20} />
        </button>
        
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-gray-400 text-sm mb-6">
            {isLogin ? 'Sign in to interact with videos and prompts.' : 'Join the community to unlock all features.'}
          </p>
          
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="email" placeholder="Email" className="w-full bg-background border border-border pl-10 pr-4 py-3 rounded-lg outline-none focus:border-[#3ea6ff] transition-colors" />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="password" placeholder="Password" className="w-full bg-background border border-border pl-10 pr-4 py-3 rounded-lg outline-none focus:border-[#3ea6ff] transition-colors" />
            </div>
            
            <button className="w-full bg-[#3ea6ff] text-black font-semibold py-3 rounded-lg hover:bg-[#65b8ff] transition-colors mt-2 cursor-pointer shadow-[0_0_15px_rgba(62,166,255,0.3)]">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
          
          <div className="mt-8 flex items-center justify-center">
            <span className="text-gray-400 text-sm">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => setIsLogin(!isLogin)} className="text-[#3ea6ff] hover:underline font-medium cursor-pointer">
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

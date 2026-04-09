import Link from 'next/link';
import { Home, Compass, PlaySquare, Clock, Cpu, Gamepad2, Code, Terminal } from 'lucide-react';

export default function Sidebar() {
  const mainLinks = [
    { icon: <Home size={22} />, label: "Home", href: "/" },
    { icon: <Compass size={22} />, label: "Trending", href: "/trending" },
    { icon: <PlaySquare size={22} />, label: "Subscriptions", href: "/subscriptions" },
  ];

  const categoryLinks = [
    { icon: <Cpu size={22} />, label: "AI & ML", href: "/category/ai" },
    { icon: <Code size={22} />, label: "Coding", href: "/category/coding" },
    { icon: <Gamepad2 size={22} />, label: "Gaming", href: "/category/gaming" },
    { icon: <Terminal size={22} />, label: "Prompt Eng", href: "/category/prompts" },
  ];

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-[240px] bg-background overflow-y-auto hidden md:block hover:overflow-y-auto z-40 pb-4 pt-3 custom-scrollbar">
      <div className="pb-3 border-b border-border mx-3">
        {mainLinks.map((link) => (
          <Link key={link.label} href={link.href} className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors">
            {link.icon}
            <span className="text-sm font-medium">{link.label}</span>
          </Link>
        ))}
      </div>
      <div className="py-3 mx-3">
        <h3 className="px-3 py-2 text-sm font-semibold text-gray-400">Categories</h3>
        {categoryLinks.map((link) => (
          <Link key={link.label} href={link.href} className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors">
            {link.icon}
            <span className="text-sm font-medium">{link.label}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}

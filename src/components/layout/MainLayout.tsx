import Header from "./Header";
import Sidebar from "./Sidebar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Header />
      <Sidebar />
      <main className="pt-14 md:pl-[240px] min-h-screen pb-8">
        <div className="p-4 md:p-6 w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

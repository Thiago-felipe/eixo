import { BottomNav, TopNav } from "@/components/bottom-nav";
import { LogoutButton } from "@/components/logout-button";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <header className="flex items-center justify-between border-b px-4 py-3">
        <span className="text-lg font-semibold">Eixo</span>
        <TopNav />
        <LogoutButton />
      </header>
      <main className="mx-auto max-w-2xl p-4">{children}</main>
      <BottomNav />
    </div>
  );
}

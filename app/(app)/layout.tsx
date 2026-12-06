import { BottomNav, TopNav } from "@/components/bottom-nav";
import { LogoutButton } from "@/components/logout-button";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <header className="flex items-center justify-between border-b px-4 py-3">
        <span className="flex items-center gap-2 text-lg font-semibold">
          <span
            className="flex size-7 items-center justify-center rounded-lg text-sm font-bold text-white"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--area-health-sleep))",
            }}
          >
            E
          </span>
          Eixo
        </span>
        <TopNav />
        <LogoutButton />
      </header>
      <main className="mx-auto max-w-2xl p-4">{children}</main>
      <BottomNav />
    </div>
  );
}

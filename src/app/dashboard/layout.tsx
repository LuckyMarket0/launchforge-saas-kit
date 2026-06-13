import { DashboardSidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950">
      <DashboardSidebar />
      <main className="lg:pl-64">
        <div className="px-4 py-8 pt-20 sm:px-8">{children}</div>
      </main>
    </div>
  );
}

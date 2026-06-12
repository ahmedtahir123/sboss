import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DASHBOARD_CAPTURE_ID } from "@/lib/downloadDashboardPdf";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader />
          <main className="flex-1 overflow-auto">
            {/* Only this region is captured for the PDF report — header,
                sidebar and footer are intentionally outside it. */}
            <div id={DASHBOARD_CAPTURE_ID} className="p-4 md:p-6">{children}</div>
            <SiteFooter />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

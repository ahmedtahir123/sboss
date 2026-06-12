import { useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { FileText, Loader2, LogOut } from "lucide-react";
import { downloadDashboardPdf } from "@/lib/downloadDashboardPdf";
import { publicApi } from "@/lib/api-client";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";
import gosLogo from "@/assets/gos-logo.png";

// Best-effort lookup of the access-gate lead email captured on the public dashboard.
function getAccessGateEmail(): string | undefined {
  try {
    const raw = sessionStorage.getItem("click_mi_access_log_v1");
    if (!raw) return undefined;
    return JSON.parse(raw)?.email || undefined;
  } catch {
    return undefined;
  }
}

export function DashboardHeader() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [downloading, setDownloading] = useState(false);

  const pageKey = (() => {
    const p = location.pathname;
    if (p.startsWith("/operations")) return "operations" as const;
    if (p.startsWith("/wmi")) return "wmi" as const;
    if (p.startsWith("/ioc")) return "ioc" as const;
    return "market" as const;
  })();

  const handleReportDownload = async () => {
    if (downloading) return;

    // The Operations report also hits the backend; the public Market
    // Intelligence dashboard logs a download analytics event. Both are
    // fire-and-forget — they must never block (or fail) the PDF download.
    if (pageKey === "market" || pageKey === "operations") {
      void publicApi
        .logReportDownload({ email: user?.email ?? getAccessGateEmail() })
        .catch(() => {
          /* best-effort; never block the download */
        });
    }

    // Screenshot the dashboard content and save it as a PDF.
    setDownloading(true);
    try {
      await downloadDashboardPdf(pageKey);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <header className="h-14 flex items-center justify-between px-4 bg-primary text-primary-foreground shadow-sm">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-primary-foreground/80 hover:text-primary-foreground" />
        <div className="flex items-center gap-2.5">
          <img
            src={gosLogo}
            alt="Government of Sindh"
            className="h-9 w-9 object-contain bg-white rounded-md p-0.5"
          />
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-bold text-primary-foreground">
              CLICK <span className="text-accent">- Sindh Business Operating System</span>
            </p>
            <p className="text-[10px] text-primary-foreground/70">Government of Sindh · Investment Department</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleReportDownload}
          disabled={downloading}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {downloading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <FileText className="h-4 w-4" />
          )}
          <span className="text-xs font-semibold hidden sm:inline">
            {downloading ? "Preparing…" : "Report Download"}
          </span>
        </button>
        {user && (
          <button
            onClick={async () => { await signOut(); navigate("/login"); }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-foreground/10 hover:bg-destructive/80 transition-colors"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4 text-primary-foreground" />
            <span className="text-xs font-semibold text-primary-foreground hidden sm:inline">Sign Out</span>
          </button>
        )}
      </div>
    </header>
  );
}

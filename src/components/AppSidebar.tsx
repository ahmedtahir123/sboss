import { BarChart3, Shield, Package, Handshake, LogIn } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { canAccess, type ProtectedSection } from "@/lib/access";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import clickLogo from "@/assets/click-logo.png";

type NavItem = {
  title: string;
  url: string;
  icon: typeof BarChart3;
  // The protected section this item belongs to, or undefined for public routes.
  section?: ProtectedSection;
};

const navItems: NavItem[] = [
  { title: "Market Intelligence", url: "/market-intelligence", icon: BarChart3 },
  { title: "Operational Hub", url: "/operations", icon: Shield, section: "operations" },
  { title: "WMI Analytics", url: "/wmi", icon: Package, section: "wmi" },
  { title: "IOC Analytics", url: "/ioc", icon: Handshake, section: "ioc" },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { user } = useAuth();

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="pt-4">
        {!collapsed && (
          <div className="px-4 pb-4 mb-2 flex items-center gap-2">
            <img
              src={clickLogo}
              alt="CLICK — Competitive and Livable City of Karachi"
              className="h-9 w-auto rounded bg-white p-0.5 shadow-sm"
            />
            <div className="leading-tight">
              <h2 className="text-xs font-bold gold-text tracking-wider uppercase">CLICK</h2>
              <p className="text-[10px] text-sidebar-foreground/60">Sindh Digital Excellence</p>
            </div>
          </div>
        )}
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground text-xs uppercase tracking-wider">
            Dashboards
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                // Hide protected sections a signed-in user has no access to.
                // (Signed-out visitors still see them, locked, as a teaser.)
                if (item.section && user && !canAccess(user.role, item.section)) {
                  return null;
                }
                const isActive =
                  location.pathname === item.url ||
                  (item.url === "/wmi" && location.pathname.startsWith("/wmi"));
                const isLocked = !!item.section && !user;
                const baseClass = `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "glass-card gold-glow text-primary font-semibold"
                    : isLocked
                    ? "text-muted-foreground/50 hover:bg-sidebar-accent"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={isLocked ? "/login" : item.url}
                        end
                        className={baseClass}
                        activeClassName=""
                      >
                        <item.icon
                          className={`h-5 w-5 shrink-0 ${
                            isActive ? "text-primary" : isLocked ? "text-muted-foreground/40" : ""
                          }`}
                        />
                        {!collapsed && (
                          <span className="text-sm flex items-center gap-2">
                            {item.title}
                            {isLocked && <span className="text-[9px] text-muted-foreground/60">🔒</span>}
                          </span>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!user && !collapsed && (
          <div className="px-4 mt-4">
            <Link
              to="/login"
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </Link>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}

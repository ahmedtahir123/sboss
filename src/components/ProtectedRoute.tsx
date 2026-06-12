import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { canAccess, landingPathForRole, type ProtectedSection } from "@/lib/access";

interface ProtectedRouteProps {
  children: React.ReactNode;
  // Which area of the portal this route belongs to. The user's role must grant
  // access to this section.
  section: ProtectedSection;
}

export function ProtectedRoute({ children, section }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground text-sm">Verifying access…</p>
        </div>
      </div>
    );
  }

  // Not signed in → go to login.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Signed in but this section is outside the user's role → send them to their
  // own landing area.
  if (!canAccess(user.role, section)) {
    return <Navigate to={landingPathForRole(user.role)} replace />;
  }

  return <>{children}</>;
}

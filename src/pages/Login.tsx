import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { landingPathForRole } from "@/lib/access";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  Shield,
  BarChart3,
  Map,
  TrendingUp,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        // For now, signup is not fully implemented in mock API
        toast({
          title: "Demo Mode",
          description: "Use existing credentials to log in. Demo credentials: admin@sindh.gov.pk / password123",
        });
        setIsSignUp(false);
      } else {
        const result = await login(email, password);
        if (result.success) {
          toast({
            title: "Welcome back",
            description: "You have been successfully logged in.",
          });
          // Send each role to the landing area it can actually access.
          navigate(landingPathForRole(result.user?.role));
        } else {
          toast({
            title: "Login failed",
            description: result.error || "Invalid credentials. Try: admin@sindh.gov.pk / password123",
            variant: "destructive",
          });
        }
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Full-bleed Sindh hero backdrop */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Karachi cityscape"
          className="h-full w-full object-cover"
        />
        {/* Brand gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, hsl(152 70% 12% / 0.96) 0%, hsl(152 65% 18% / 0.88) 45%, hsl(152 55% 28% / 0.55) 75%, hsl(152 50% 35% / 0.35) 100%)",
          }}
        />
        {/* Decorative gold orb */}
        <div
          className="absolute -top-40 -right-32 h-[36rem] w-[36rem] rounded-full blur-3xl opacity-25"
          style={{
            background:
              "radial-gradient(circle, hsl(43 88% 54% / 0.7), transparent 70%)",
          }}
        />
      </div>

      {/* Content grid */}
      <div className="relative z-10 grid min-h-screen lg:grid-cols-2">
        {/* LEFT — Hero copy */}
        <aside className="hidden lg:flex flex-col justify-between p-10 xl:p-14 text-primary-foreground">
          <div className="flex items-center gap-3 animate-fade-in-up">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary gold-glow">
              <Shield className="h-6 w-6 text-secondary-foreground" />
            </div>
            <div className="leading-tight">
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary-foreground/70">
                Government of Sindh
              </p>
              <p className="font-bold text-lg gold-text">CLICK</p>
            </div>
          </div>

          <div className="max-w-xl space-y-6 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1 text-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-secondary" />
              Sindh Digital Excellence Platform
            </span>
            <h1 className="text-4xl xl:text-5xl font-bold leading-[1.05] tracking-tight">
              Govern with{" "}
              <span className="gold-text">data-driven clarity</span> across
              every district of Sindh.
            </h1>
            <p className="text-base xl:text-lg text-primary-foreground/85 leading-relaxed">
              One operating system for licensing, market intelligence, and
              executive briefings — built for the officers who shape the
              province.
            </p>

            <ul className="grid gap-3 pt-2">
              {[
                { icon: BarChart3, label: "Operational SLA & rejection analytics" },
                { icon: Map, label: "District-level license heatmaps" },
                { icon: TrendingUp, label: "Live market intelligence signals" },
              ].map((f) => (
                <li
                  key={f.label}
                  className="flex items-center gap-3 text-sm text-primary-foreground/90"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 backdrop-blur-sm">
                    <f.icon className="h-4 w-4 text-secondary" />
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-6 text-xs text-primary-foreground/75 animate-fade-in-up">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-secondary" />
              ISO-grade security
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-secondary" />
              CLICK Program
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-secondary" />
              Audit-ready
            </span>
          </div>
        </aside>

        {/* RIGHT — Sign-in card */}
        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md animate-fade-in-up">
            {/* Mobile brand */}
            <div className="lg:hidden text-center space-y-2 mb-6 text-primary-foreground">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-secondary gold-glow mb-1">
                <Shield className="h-7 w-7 text-secondary-foreground" />
              </div>
              <h1 className="text-2xl font-bold gold-text tracking-wider uppercase">
                CLICK
              </h1>
              <p className="text-sm text-primary-foreground/80">
                Sindh Digital Excellence — Secure Access Portal
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card/95 backdrop-blur-xl shadow-2xl p-7 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  Secure Access Portal
                </p>
                <h2 className="text-2xl font-bold text-foreground">
                  {isSignUp ? "Create your account" : "Welcome back"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isSignUp
                    ? "Provision a new officer profile to access protected dashboards."
                    : "Sign in to continue to your operational command center."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Official email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@sindh.gov.pk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      className="h-11 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full h-11 text-sm font-semibold group"
                  disabled={loading}
                >
                  {loading ? (
                    "Please wait…"
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      {isSignUp ? "Create Account" : "Sign In"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  )}
                </Button>
              </form>

              {/* <div className="text-center">
                <button
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  {isSignUp
                    ? "Already have an account? Sign in"
                    : "Need an account? Sign up"}
                </button>
              </div> */}

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-wider">
                  <span className="bg-card px-2 text-muted-foreground">or</span>
                </div>
              </div>

              <a
                href="/market-intelligence"
                className="flex items-center justify-center gap-2 h-11 w-full rounded-md border border-border bg-background text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                View public Market Intelligence
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-5 text-center text-[11px] text-primary-foreground/70">
              Protected dashboards require authenticated access · CLICK Program
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

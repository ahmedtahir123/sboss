import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { Lock, Mail, ArrowRight } from "lucide-react";
import clickLogo from "@/assets/click-logo.png";
import { publicApi } from "@/lib/api-client";

const STORAGE_KEY = "click_mi_access_granted_v1";

// Default fallbacks (if API fails)
const DEFAULT_OCCUPATIONS = [
  "Government Analyst",
  "Investor / VC",
  "Researcher / Academic",
  "Journalist / Press",
  "Civil Society / NGO",
  "Student",
  "Entrepreneur",
  "Other",
];

const DEFAULT_REFERRAL_SOURCES = [
  "Word of mouth",
  "Government announcement",
  "LinkedIn",
  "News / Press",
  "Search engine",
  "Conference / Event",
  "Other",
];

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  gender: z.enum(["Male", "Female", "Prefer not to say"], { errorMap: () => ({ message: "Select gender" }) }),
  occupation: z.string().trim().min(2, "Select occupation").max(80),
  occupationOther: z.string().trim().max(80).optional(),
  referral: z.string().trim().min(2, "Select referral").max(80),
});

export function AccessGate({ children }: { children: React.ReactNode }) {
  const [granted, setGranted] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  });

  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [occupation, setOccupation] = useState("");
  const [occupationOther, setOccupationOther] = useState("");
  const [referral, setReferral] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [occupations, setOccupations] = useState<string[]>(DEFAULT_OCCUPATIONS);
  const [referralSources, setReferralSources] = useState<string[]>(DEFAULT_REFERRAL_SOURCES);

  // Fetch form metadata and auto-capture IP (best-effort; non-blocking)
  useEffect(() => {
    if (granted) return;
    let cancelled = false;
    // Fetch form metadata from API
    (async () => {
      try {
        const result = await publicApi.getAccessGateFormMetadata();
        if (!cancelled && result.success && result.data) {
          setOccupations(result.data.occupations);
          setReferralSources(result.data.referralSources);
        }
      } catch {
        // Fall back to defaults on error
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [granted]);

  const occLabel = useMemo(() => (occupation === "Other" ? occupationOther : occupation), [occupation, occupationOther]);

  if (granted) return <>{children}</>;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = schema.safeParse({
      email,
      gender,
      occupation: occLabel,
      occupationOther,
      referral,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please complete the form");
      return;
    }
    setSubmitting(true);

    // Submit lead to backend (mock) ingest
    try {
      const result = await publicApi.submitAccessGate({
        email: parsed.data.email,
        gender: parsed.data.gender,
        occupation: parsed.data.occupation,
        referral: parsed.data.referral,
      });
      if (!result.success) {
        setError(result.error ?? "Could not submit. Please try again.");
        setSubmitting(false);
        return;
      }
    } catch {
      setError("Could not submit. Please try again.");
      setSubmitting(false);
      return;
    }

    // Persist locally so access survives reloads within the session
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
      const log = {
        email: parsed.data.email,
        gender: parsed.data.gender,
        occupation: parsed.data.occupation,
        referral: parsed.data.referral,
        ts: new Date().toISOString(),
      };
      sessionStorage.setItem("click_mi_access_log_v1", JSON.stringify(log));
    } catch {
      /* ignore */
    }
    setGranted(true);
    setSubmitting(false);
  };

  return (
    <div className="relative min-h-[80vh]">
      {/* Blurred dashboard preview behind gate */}
      <div
        aria-hidden
        className="pointer-events-none select-none absolute inset-0"
        style={{ filter: "blur(8px)", opacity: 0.9 }}
      >
        {children}
      </div>

      {/* Light scrim */}
      <div className="absolute inset-0 bg-background/30 backdrop-blur-sm" />

      {/* Centered glass form */}
      <div className="relative z-10 flex min-h-[80vh] items-center justify-center p-4">
        <form
          onSubmit={onSubmit}
          className="w-full max-w-lg glass-card p-7 md:p-8 shadow-elevated"
          style={{ background: "hsl(var(--card) / 0.92)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <img src={clickLogo} alt="CLICK" className="h-11 w-auto rounded bg-white p-0.5" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-primary font-semibold">
                Government of Sindh · CLICK
              </p>
              <h2 className="text-xl font-bold text-foreground leading-tight">Request Access</h2>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mb-5 flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-accent" />
            Submit your details to unlock the Market Intelligence dashboard.
          </p>

          <div className="space-y-3.5">
            <Field label="Email">
              <div className="relative">
                <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organisation.gov.pk"
                  className={inputCls + " pl-8"}
                  required
                  maxLength={255}
                />
              </div>
            </Field>

            <Field label="Gender">
              <select value={gender} onChange={(e) => setGender(e.target.value)} className={inputCls} required>
                <option value="" disabled>Select…</option>
                <option>Male</option>
                <option>Female</option>
                <option>Prefer not to say</option>
              </select>
            </Field>

            <Field label="Occupation">
              <select value={occupation} onChange={(e) => setOccupation(e.target.value)} className={inputCls} required>
                <option value="" disabled>Select…</option>
                {occupations.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              {occupation === "Other" && (
                <input
                  type="text"
                  value={occupationOther}
                  onChange={(e) => setOccupationOther(e.target.value)}
                  placeholder="Please specify"
                  className={inputCls + " mt-2"}
                  maxLength={80}
                  required
                />
              )}
            </Field>

            <Field label="Where did you get to know about this?">
              <select value={referral} onChange={(e) => setReferral(e.target.value)} className={inputCls} required>
                <option value="" disabled>Select…</option>
                {referralSources.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </Field>
          </div>

          {error && (
            <p className="mt-3 text-xs text-destructive font-medium">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-60"
          >
            {submitting ? "Granting access…" : "Unlock Dashboard"}
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="mt-3 text-[10px] text-muted-foreground text-center">
            Your details are used solely for analytics under the CLICK programme.
          </p>
        </form>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

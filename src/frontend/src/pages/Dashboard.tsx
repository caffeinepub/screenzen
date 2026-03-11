import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CURRENT_STREAK,
  DAILY_GOAL_MINUTES,
  TODAY_USED_MINUTES,
  sampleApps,
} from "@/data/sampleData";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Flame,
  Shield,
  Smartphone,
  TrendingUp,
  Wind,
} from "lucide-react";
import { useState } from "react";

function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function DonutChart({ used, goal }: { used: number; goal: number }) {
  const size = 180;
  const sw = 16;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(used / goal, 1);
  const overLimit = used > goal;
  const dashoffset = circ * (1 - pct);

  return (
    <div
      className="relative inline-flex items-center justify-center"
      data-ocid="dashboard.goal_chart"
    >
      <svg
        width={size}
        height={size}
        className="-rotate-90"
        role="img"
        aria-label="Screen time progress"
      >
        <title>Screen time progress</title>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="oklch(0.88 0.04 130 / 0.5)"
          strokeWidth={sw}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={overLimit ? "oklch(0.58 0.18 27)" : "oklch(0.52 0.13 145)"}
          strokeWidth={sw}
          strokeDasharray={circ}
          strokeDashoffset={dashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-bold text-foreground leading-none">
          {formatTime(used)}
        </span>
        <span className="text-xs text-muted-foreground mt-1">
          of {formatTime(goal)} goal
        </span>
        {overLimit && (
          <Badge variant="destructive" className="mt-2 text-[10px] px-1.5 py-0">
            Over limit
          </Badge>
        )}
      </div>
    </div>
  );
}

const quotes = [
  "The quieter you become, the more you can hear.",
  "Nature does not hurry, yet everything is accomplished.",
  "In every walk with nature, one receives far more than one seeks.",
  "Almost everything will work again if you unplug it for a few minutes.",
];

export default function Dashboard() {
  const [showBreak, setShowBreak] = useState(false);
  const quote = quotes[new Date().getDay() % quotes.length];
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const blockedToday = 14;

  return (
    <div data-ocid="dashboard.page" className="space-y-6">
      <div className="float-in">
        <p className="text-sm text-muted-foreground font-medium">{today}</p>
        <h1 className="font-display text-3xl font-semibold text-foreground mt-1">
          Good morning 🌿
        </h1>
        <p className="text-sm text-muted-foreground mt-1 italic">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center gap-4 float-in stagger-1">
          <div className="w-full flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Today&apos;s Screen Time
            </h2>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </div>
          <DonutChart used={TODAY_USED_MINUTES} goal={DAILY_GOAL_MINUTES} />
          <p className="text-xs text-muted-foreground text-center">
            You&apos;ve exceeded your {formatTime(DAILY_GOAL_MINUTES)} daily
            goal by{" "}
            <span className="text-destructive font-semibold">
              {formatTime(TODAY_USED_MINUTES - DAILY_GOAL_MINUTES)}
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-4 float-in stagger-2">
          <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">
                {sampleApps.length}
              </p>
              <p className="text-sm text-muted-foreground">Apps used today</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-destructive/12 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">
                {blockedToday}
              </p>
              <p className="text-sm text-muted-foreground">
                Sites blocked today
              </p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
              <Flame
                className="w-5 h-5"
                style={{ color: "oklch(0.65 0.16 55)" }}
              />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">
                {CURRENT_STREAK} days
              </p>
              <p className="text-sm text-muted-foreground">Current streak 🔥</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 float-in stagger-3">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-semibold text-foreground">
            App Usage Today
          </h2>
          <Link
            to="/app-limits"
            className="text-xs text-primary hover:underline flex items-center gap-1"
          >
            Manage limits <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="space-y-4">
          {sampleApps.map((app) => {
            const pct = app.limitMinutes
              ? Math.min((app.usedMinutes / app.limitMinutes) * 100, 100)
              : (app.usedMinutes / 120) * 50;
            const overLimit =
              app.limitMinutes !== null && app.usedMinutes > app.limitMinutes;
            return (
              <div key={app.id} className="flex items-center gap-3">
                <span className="text-xl w-8 text-center flex-shrink-0">
                  {app.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground truncate">
                      {app.name}
                    </span>
                    <span
                      className={`text-xs font-medium ml-2 flex-shrink-0 ${overLimit ? "text-destructive" : "text-muted-foreground"}`}
                    >
                      {formatTime(app.usedMinutes)}
                      {app.limitMinutes
                        ? ` / ${formatTime(app.limitMinutes)}`
                        : ""}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        background: overLimit
                          ? "oklch(0.58 0.18 27)"
                          : app.color,
                      }}
                    />
                  </div>
                </div>
                {overLimit && (
                  <Badge
                    variant="destructive"
                    className="text-[9px] px-1 py-0 flex-shrink-0"
                  >
                    Over
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div
        className="glass-card rounded-2xl p-6 float-in stagger-4"
        style={{ background: "oklch(0.94 0.06 145 / 0.55)" }}
      >
        <div className="flex items-start gap-4">
          <div className="text-3xl">🌿</div>
          <div className="flex-1">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Time for a mindful break?
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              You&apos;ve been active for a while. A short break can refresh
              your mind and reduce eye strain.
            </p>
            <Button
              onClick={() => setShowBreak(true)}
              className="mt-4 bg-primary/90 hover:bg-primary text-primary-foreground shadow-sm"
              data-ocid="dashboard.break_button"
            >
              <Wind className="w-4 h-4 mr-2" />
              Take a Mindful Break
            </Button>
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-muted-foreground py-2">
        © {new Date().getFullYear()}. Built with{" "}
        <span className="text-primary">♥</span> using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-primary"
        >
          caffeine.ai
        </a>
      </footer>

      {showBreak && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "oklch(0.15 0.05 145 / 0.92)" }}
        >
          <div className="text-center px-8 max-w-sm">
            <div
              className="w-32 h-32 rounded-full mx-auto mb-8 breathing-circle"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.65 0.15 145 / 0.8), oklch(0.45 0.12 145 / 0.4))",
              }}
            />
            <h2 className="font-display text-2xl font-semibold text-white mb-3">
              Breathe with me
            </h2>
            <p className="text-green-200 text-sm leading-relaxed mb-8">
              Inhale slowly... hold... and exhale gently. Let the tension leave
              your body.
            </p>
            <Button
              variant="outline"
              onClick={() => setShowBreak(false)}
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              I feel refreshed ✨
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

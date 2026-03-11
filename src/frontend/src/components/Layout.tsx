import { Link, useRouter } from "@tanstack/react-router";
import { Calendar, Clock, Heart, Leaf, Shield } from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: Leaf },
  { to: "/app-limits", label: "App Limits", icon: Clock },
  { to: "/blocker", label: "Blocker", icon: Shield },
  { to: "/schedule", label: "Schedule", icon: Calendar },
  { to: "/mindfulness", label: "Mindfulness", icon: Heart },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  return (
    <div className="min-h-screen relative">
      {/* Fixed Northern Sky Aura background */}
      <div className="fixed inset-0 -z-10">
        <img
          src="/assets/generated/nature-bg.dim_1920x1080.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-transparent to-cyan-950/30" />
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 flex-col glass-sidebar z-30 py-8 px-4">
        {/* Logo */}
        <div className="mb-10 px-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary/90 flex items-center justify-center shadow-sm">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-foreground leading-none">
                ScreenZen
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Digital wellness
              </p>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon }) => {
            const isActive =
              to === "/" ? currentPath === "/" : currentPath.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                data-ocid="nav.link"
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
                }`}
              >
                <Icon
                  className={`w-4.5 h-4.5 ${isActive ? "text-primary" : ""}`}
                  size={18}
                />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-3 pt-4 border-t border-border/60">
          <p className="text-xs text-muted-foreground leading-relaxed">
            🌿 Take it one mindful moment at a time.
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="md:ml-64 min-h-screen pb-24 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">{children}</div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-bottom-nav z-30 flex items-center justify-around px-2 py-2">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive =
            to === "/" ? currentPath === "/" : currentPath.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              data-ocid="nav.link"
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-all min-w-0 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium truncate">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { type AppUsage, sampleApps } from "@/data/sampleData";
import { Clock, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

const categoryColors: Record<string, string> = {
  Social: "oklch(0.72 0.14 10)",
  Entertainment: "oklch(0.62 0.18 27)",
  Browser: "oklch(0.6 0.12 200)",
  Productivity: "oklch(0.58 0.13 145)",
  Gaming: "oklch(0.6 0.16 280)",
};

export default function AppLimits() {
  const [apps, setApps] = useState<AppUsage[]>(sampleApps);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newApp, setNewApp] = useState({
    name: "",
    category: "Social",
    icon: "📱",
    limitMinutes: "60",
  });

  const toggleApp = (id: string) => {
    setApps((prev) =>
      prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)),
    );
  };

  const updateLimit = (id: string, val: string) => {
    const mins = Number.parseInt(val);
    if (!Number.isNaN(mins) && mins > 0) {
      setApps((prev) =>
        prev.map((a) => (a.id === id ? { ...a, limitMinutes: mins } : a)),
      );
    }
  };

  const addApp = () => {
    if (!newApp.name.trim()) return;
    const app: AppUsage = {
      id: Date.now().toString(),
      name: newApp.name,
      category: newApp.category,
      icon: newApp.icon,
      usedMinutes: 0,
      limitMinutes: Number.parseInt(newApp.limitMinutes) || 60,
      enabled: true,
      color: categoryColors[newApp.category] ?? "oklch(0.6 0.1 145)",
    };
    setApps((prev) => [...prev, app]);
    setNewApp({ name: "", category: "Social", icon: "📱", limitMinutes: "60" });
    setDialogOpen(false);
    toast.success(`${app.name} added to tracking`);
  };

  return (
    <div data-ocid="app_limits.page" className="space-y-6">
      <div className="flex items-center justify-between float-in">
        <div>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            App Limits
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Set daily time boundaries for your apps
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="app_limits.add_button"
              className="gap-2 bg-primary/90 hover:bg-primary"
            >
              <Plus className="w-4 h-4" />
              Add App
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-panel border-border/60">
            <DialogHeader>
              <DialogTitle className="font-display">
                Track a New App
              </DialogTitle>
              <DialogDescription>
                Set a daily time limit for this application.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label htmlFor="new-app-name">App Name</Label>
                <Input
                  id="new-app-name"
                  placeholder="e.g., Netflix"
                  value={newApp.name}
                  onChange={(e) =>
                    setNewApp((p) => ({ ...p, name: e.target.value }))
                  }
                  data-ocid="app_limits.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select
                  value={newApp.category}
                  onValueChange={(v) =>
                    setNewApp((p) => ({ ...p, category: v }))
                  }
                >
                  <SelectTrigger data-ocid="app_limits.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      "Social",
                      "Entertainment",
                      "Browser",
                      "Productivity",
                      "Gaming",
                    ].map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-app-limit">Daily Limit (minutes)</Label>
                <Input
                  id="new-app-limit"
                  type="number"
                  min={1}
                  placeholder="60"
                  value={newApp.limitMinutes}
                  onChange={(e) =>
                    setNewApp((p) => ({ ...p, limitMinutes: e.target.value }))
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="ghost"
                onClick={() => setDialogOpen(false)}
                data-ocid="app_limits.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={addApp}
                data-ocid="app_limits.confirm_button"
                className="bg-primary/90 hover:bg-primary"
              >
                Add App
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden float-in stagger-1">
        <div className="px-6 py-4 border-b border-border/40">
          <div className="grid grid-cols-[1fr_auto_120px_44px] gap-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            <span>Application</span>
            <span>Used Today</span>
            <span>Daily Limit</span>
            <span>Active</span>
          </div>
        </div>
        <div className="divide-y divide-border/30">
          {apps.map((app, idx) => {
            const overLimit =
              app.limitMinutes !== null && app.usedMinutes > app.limitMinutes;
            const ocidNum = idx + 1;
            return (
              <div
                key={app.id}
                data-ocid={`app_limits.item.${ocidNum}`}
                className="px-6 py-4 grid grid-cols-[1fr_auto_120px_44px] gap-4 items-center hover:bg-primary/4 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xl">{app.icon}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {app.name}
                    </p>
                    <Badge
                      variant="secondary"
                      className="text-[10px] px-1.5 py-0 mt-0.5"
                      style={{
                        background: `${categoryColors[app.category] ?? "oklch(0.6 0.1 145)"}22`,
                        color:
                          categoryColors[app.category] ?? "oklch(0.5 0.1 145)",
                      }}
                    >
                      {app.category}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                  <span
                    className={`text-sm font-medium ${overLimit ? "text-destructive" : "text-foreground"}`}
                  >
                    {formatTime(app.usedMinutes)}
                  </span>
                  {overLimit && (
                    <span className="text-[10px] text-destructive font-semibold">
                      ⚠
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Input
                    type="number"
                    min={1}
                    value={app.limitMinutes ?? ""}
                    placeholder="No limit"
                    onChange={(e) => updateLimit(app.id, e.target.value)}
                    className="h-8 text-sm w-full"
                    data-ocid={`app_limits.input.${ocidNum}`}
                  />
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    m
                  </span>
                </div>
                <Switch
                  checked={app.enabled}
                  onCheckedChange={() => toggleApp(app.id)}
                  data-ocid={`app_limits.toggle.${ocidNum}`}
                />
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center float-in stagger-2">
        🌱 Small limits add up to big changes in your daily wellbeing.
      </p>
    </div>
  );
}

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
import { type BlockedSite, sampleBlocklist } from "@/data/sampleData";
import {
  AlertTriangle,
  Globe,
  Plus,
  Shield,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const categoryConfig = {
  adult: {
    label: "Adult",
    color: "oklch(0.55 0.2 27)",
    bg: "oklch(0.55 0.2 27 / 0.12)",
    icon: "🔞",
  },
  social: {
    label: "Social Media",
    color: "oklch(0.55 0.15 220)",
    bg: "oklch(0.55 0.15 220 / 0.12)",
    icon: "💬",
  },
  gaming: {
    label: "Gaming",
    color: "oklch(0.55 0.18 280)",
    bg: "oklch(0.55 0.18 280 / 0.12)",
    icon: "🎮",
  },
  custom: {
    label: "Custom",
    color: "oklch(0.5 0.1 140)",
    bg: "oklch(0.5 0.1 140 / 0.12)",
    icon: "🌐",
  },
};

export default function WebsiteBlocker() {
  const [adultBlocking, setAdultBlocking] = useState(true);
  const [socialBlocking, setSocialBlocking] = useState(true);
  const [blocklist, setBlocklist] = useState<BlockedSite[]>(sampleBlocklist);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newSite, setNewSite] = useState({
    url: "",
    category: "custom" as BlockedSite["category"],
  });

  const removeSite = (id: string, url: string) => {
    setBlocklist((prev) => prev.filter((s) => s.id !== id));
    toast.success(`${url} removed from blocklist`);
  };

  const addSite = () => {
    if (!newSite.url.trim()) return;
    const site: BlockedSite = {
      id: Date.now().toString(),
      url: newSite.url
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\//, ""),
      category: newSite.category,
      enabled: true,
    };
    setBlocklist((prev) => [...prev, site]);
    setNewSite({ url: "", category: "custom" });
    setDialogOpen(false);
    toast.success(`${site.url} added to blocklist`);
  };

  return (
    <div data-ocid="blocker.page" className="space-y-6">
      <div className="float-in">
        <h1 className="font-display text-3xl font-semibold text-foreground">
          Website Blocker
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Protect your focus and digital wellbeing
        </p>
      </div>

      {/* Adult content block - prominent */}
      <div
        className="glass-card rounded-2xl p-6 float-in stagger-1 border-2"
        style={{
          borderColor: adultBlocking
            ? "oklch(0.55 0.2 27 / 0.4)"
            : "oklch(0.88 0.04 130)",
        }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: adultBlocking
                ? "oklch(0.55 0.2 27 / 0.12)"
                : "oklch(0.88 0.04 130 / 0.5)",
            }}
          >
            <ShieldAlert
              className="w-6 h-6"
              style={{
                color: adultBlocking
                  ? "oklch(0.55 0.2 27)"
                  : "oklch(0.6 0.06 140)",
              }}
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                  Adult Content Blocking
                  {adultBlocking && (
                    <Badge
                      style={{
                        background: "oklch(0.55 0.2 27 / 0.12)",
                        color: "oklch(0.45 0.18 27)",
                      }}
                    >
                      Active
                    </Badge>
                  )}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Blocks adult and explicit content websites across all
                  browsers. Strongly recommended for a healthier digital
                  environment.
                </p>
              </div>
              <Switch
                checked={adultBlocking}
                onCheckedChange={(v) => {
                  setAdultBlocking(v);
                  toast(
                    v
                      ? "Adult content blocking enabled"
                      : "Adult content blocking disabled",
                  );
                }}
                data-ocid="blocker.adult_switch"
                className="ml-4 flex-shrink-0"
              />
            </div>
            {adultBlocking && (
              <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <AlertTriangle className="w-3.5 h-3.5" />
                Blocking known adult domains. DNS-level filtering recommended
                for complete protection.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Social media block */}
      <div className="glass-card rounded-2xl p-6 float-in stagger-2">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-blue-100/60 flex items-center justify-center flex-shrink-0">
            <Globe
              className="w-5 h-5"
              style={{ color: "oklch(0.55 0.15 220)" }}
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-semibold text-foreground">
                  Social Media Blocking
                </h2>
                <p className="text-sm text-muted-foreground">
                  Block social platforms during focus time to reduce
                  distractions.
                </p>
              </div>
              <Switch
                checked={socialBlocking}
                onCheckedChange={(v) => {
                  setSocialBlocking(v);
                  toast(
                    v ? "Social blocking enabled" : "Social blocking disabled",
                  );
                }}
                data-ocid="blocker.social_switch"
                className="ml-4 flex-shrink-0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Custom blocklist */}
      <div className="glass-card rounded-2xl overflow-hidden float-in stagger-3">
        <div className="px-6 py-4 border-b border-border/40 flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-foreground flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Custom Blocklist
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {blocklist.length} sites blocked
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button
                size="sm"
                data-ocid="blocker.add_button"
                className="gap-1.5 bg-primary/90 hover:bg-primary"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Site
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-panel border-border/60">
              <DialogHeader>
                <DialogTitle className="font-display">
                  Block a Website
                </DialogTitle>
                <DialogDescription>
                  Add a domain to your blocklist.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="space-y-1.5">
                  <Label>Domain (e.g. reddit.com)</Label>
                  <Input
                    placeholder="example.com"
                    value={newSite.url}
                    onChange={(e) =>
                      setNewSite((p) => ({ ...p, url: e.target.value }))
                    }
                    data-ocid="blocker.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select
                    value={newSite.category}
                    onValueChange={(v) =>
                      setNewSite((p) => ({
                        ...p,
                        category: v as BlockedSite["category"],
                      }))
                    }
                  >
                    <SelectTrigger data-ocid="blocker.select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="adult">🔞 Adult</SelectItem>
                      <SelectItem value="social">💬 Social Media</SelectItem>
                      <SelectItem value="gaming">🎮 Gaming</SelectItem>
                      <SelectItem value="custom">🌐 Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="ghost"
                  onClick={() => setDialogOpen(false)}
                  data-ocid="blocker.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  onClick={addSite}
                  data-ocid="blocker.confirm_button"
                  className="bg-primary/90 hover:bg-primary"
                >
                  Block Site
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {blocklist.length === 0 ? (
          <div className="py-12 text-center" data-ocid="blocker.empty_state">
            <Shield className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              No custom sites blocked yet.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border/30">
            {blocklist.map((site, idx) => {
              const cfg = categoryConfig[site.category];
              const ocidNum = idx + 1;
              return (
                <div
                  key={site.id}
                  data-ocid={`blocker.item.${ocidNum}`}
                  className="px-6 py-4 flex items-center gap-4 hover:bg-primary/4 transition-colors"
                >
                  <span className="text-lg">{cfg.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {site.url}
                    </p>
                  </div>
                  <Badge
                    className="text-xs flex-shrink-0"
                    style={{
                      background: cfg.bg,
                      color: cfg.color,
                      border: "none",
                    }}
                  >
                    {cfg.label}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
                    onClick={() => removeSite(site.id, site.url)}
                    data-ocid={`blocker.delete_button.${ocidNum}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

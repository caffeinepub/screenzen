import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { type Schedule, sampleSchedules } from "@/data/sampleData";
import { Clock, Pencil, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimeRange(s: Schedule): string {
  return `${pad(s.startHour)}:${pad(s.startMin)} – ${pad(s.endHour)}:${pad(s.endMin)}`;
}

const EMPTY_SCHEDULE: Omit<Schedule, "id"> = {
  name: "",
  startHour: 9,
  startMin: 0,
  endHour: 17,
  endMin: 0,
  days: [false, true, true, true, true, true, false],
  active: true,
  icon: "🌿",
};

export default function FocusSchedule() {
  const [schedules, setSchedules] = useState<Schedule[]>(sampleSchedules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Schedule | null>(null);
  const [form, setForm] = useState<Omit<Schedule, "id">>(EMPTY_SCHEDULE);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_SCHEDULE);
    setDialogOpen(true);
  };

  const openEdit = (s: Schedule) => {
    setEditing(s);
    setForm({
      name: s.name,
      startHour: s.startHour,
      startMin: s.startMin,
      endHour: s.endHour,
      endMin: s.endMin,
      days: [...s.days],
      active: s.active,
      icon: s.icon,
    });
    setDialogOpen(true);
  };

  const saveSchedule = () => {
    if (!form.name.trim()) return;
    if (editing) {
      setSchedules((prev) =>
        prev.map((s) =>
          s.id === editing.id ? { ...form, id: editing.id } : s,
        ),
      );
      toast.success("Schedule updated");
    } else {
      setSchedules((prev) => [...prev, { ...form, id: Date.now().toString() }]);
      toast.success("Schedule created");
    }
    setDialogOpen(false);
  };

  const toggleSchedule = (id: string) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)),
    );
  };

  const setFormField = <K extends keyof typeof form>(
    key: K,
    val: (typeof form)[K],
  ) => {
    setForm((p) => ({ ...p, [key]: val }));
  };

  return (
    <div data-ocid="schedule.page" className="space-y-6">
      <div className="flex items-center justify-between float-in">
        <div>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            Focus Schedule
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Automated limits that match your daily rhythm
          </p>
        </div>
        <Button
          onClick={openCreate}
          data-ocid="schedule.add_button"
          className="gap-2 bg-primary/90 hover:bg-primary"
        >
          <Plus className="w-4 h-4" />
          New Schedule
        </Button>
      </div>

      <div className="space-y-4">
        {schedules.length === 0 ? (
          <div
            className="glass-card rounded-2xl py-16 text-center"
            data-ocid="schedule.empty_state"
          >
            <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              No schedules yet. Create your first one!
            </p>
          </div>
        ) : (
          schedules.map((schedule, idx) => {
            const activeDays = schedule.days.filter(Boolean).length;
            const ocidNum = idx + 1;
            return (
              <div
                key={schedule.id}
                data-ocid={`schedule.item.${ocidNum}`}
                className={`glass-card rounded-2xl p-5 float-in transition-all ${
                  schedule.active ? "" : "opacity-60"
                }`}
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/12 flex items-center justify-center text-xl flex-shrink-0">
                    {schedule.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <h3 className="font-display text-base font-semibold text-foreground truncate">
                          {schedule.name}
                        </h3>
                        <Badge
                          variant={schedule.active ? "default" : "secondary"}
                          className="text-[10px] px-1.5 py-0 flex-shrink-0"
                          style={
                            schedule.active
                              ? {
                                  background: "oklch(0.48 0.13 145 / 0.15)",
                                  color: "oklch(0.38 0.12 145)",
                                  border: "none",
                                }
                              : {}
                          }
                        >
                          {schedule.active ? "Active" : "Paused"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8 text-muted-foreground hover:text-foreground"
                          onClick={() => openEdit(schedule)}
                          data-ocid={`schedule.edit_button.${ocidNum}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Switch
                          checked={schedule.active}
                          onCheckedChange={() => toggleSchedule(schedule.id)}
                          data-ocid={`schedule.toggle.${ocidNum}`}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{formatTimeRange(schedule)}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {activeDays === 7
                          ? "Every day"
                          : activeDays === 5 &&
                              !schedule.days[0] &&
                              !schedule.days[6]
                            ? "Weekdays"
                            : `${activeDays} days/week`}
                      </span>
                    </div>
                    <div className="flex gap-1 mt-3">
                      {DAY_LABELS.map((day, i) => (
                        <div
                          key={day}
                          className={`w-8 h-7 rounded-md text-[11px] font-medium flex items-center justify-center transition-colors ${
                            schedule.days[i]
                              ? "bg-primary/90 text-primary-foreground"
                              : "bg-muted/60 text-muted-foreground"
                          }`}
                        >
                          {day}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Create / Edit dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="glass-panel border-border/60 max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Edit Schedule" : "Create Schedule"}
            </DialogTitle>
            <DialogDescription>
              Configure when restrictions are automatically applied.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="schedule-name">Schedule Name</Label>
              <Input
                id="schedule-name"
                placeholder="e.g., Evening Wind-Down"
                value={form.name}
                onChange={(e) => setFormField("name", e.target.value)}
                data-ocid="schedule.input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="start-hour">Start Time</Label>
                <div className="flex items-center gap-1">
                  <Input
                    id="start-hour"
                    type="number"
                    min={0}
                    max={23}
                    value={form.startHour}
                    onChange={(e) =>
                      setFormField("startHour", Number(e.target.value))
                    }
                    className="w-16 text-center"
                  />
                  <span className="text-muted-foreground font-medium">:</span>
                  <Input
                    type="number"
                    min={0}
                    max={59}
                    value={form.startMin}
                    onChange={(e) =>
                      setFormField("startMin", Number(e.target.value))
                    }
                    className="w-16 text-center"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="end-hour">End Time</Label>
                <div className="flex items-center gap-1">
                  <Input
                    id="end-hour"
                    type="number"
                    min={0}
                    max={23}
                    value={form.endHour}
                    onChange={(e) =>
                      setFormField("endHour", Number(e.target.value))
                    }
                    className="w-16 text-center"
                  />
                  <span className="text-muted-foreground font-medium">:</span>
                  <Input
                    type="number"
                    min={0}
                    max={59}
                    value={form.endMin}
                    onChange={(e) =>
                      setFormField("endMin", Number(e.target.value))
                    }
                    className="w-16 text-center"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Active Days</Label>
              <div className="flex gap-2 flex-wrap">
                {DAY_LABELS.map((day, i) => {
                  const checkId = `day-check-${day}`;
                  return (
                    <div key={day} className="flex items-center gap-1.5">
                      <Checkbox
                        id={checkId}
                        checked={form.days[i]}
                        onCheckedChange={(v) => {
                          const next = [...form.days];
                          next[i] = Boolean(v);
                          setFormField("days", next);
                        }}
                        data-ocid="schedule.checkbox"
                      />
                      <Label
                        htmlFor={checkId}
                        className="text-sm cursor-pointer font-normal"
                      >
                        {day}
                      </Label>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="schedule-active">Enable schedule</Label>
              <Switch
                id="schedule-active"
                checked={form.active}
                onCheckedChange={(v) => setFormField("active", v)}
                data-ocid="schedule.toggle"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setDialogOpen(false)}
              data-ocid="schedule.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={saveSchedule}
              data-ocid="schedule.save_button"
              className="bg-primary/90 hover:bg-primary"
            >
              {editing ? "Save Changes" : "Create Schedule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

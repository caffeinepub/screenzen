import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { mindfulnessPrompts } from "@/data/sampleData";
import { Eye, Heart, Wind } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const LEAF_PARTICLES = [
  { emoji: "🍃", id: "leaf-1" },
  { emoji: "🌿", id: "leaf-2" },
  { emoji: "✨", id: "leaf-3" },
  { emoji: "🍃", id: "leaf-4" },
  { emoji: "🌱", id: "leaf-5" },
];

export default function Mindfulness() {
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [frequency, setFrequency] = useState(30);
  const [breakDuration, setBreakDuration] = useState(5);
  const [showBreak, setShowBreak] = useState(false);
  const [currentPromptIdx, setCurrentPromptIdx] = useState(0);
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">(
    "inhale",
  );

  const startBreak = () => {
    setCurrentPromptIdx(Math.floor(Math.random() * mindfulnessPrompts.length));
    setBreathPhase("inhale");
    setShowBreak(true);

    let phase = 0;
    const phases: Array<"inhale" | "hold" | "exhale"> = [
      "inhale",
      "hold",
      "exhale",
    ];
    const interval = setInterval(() => {
      phase = (phase + 1) % 3;
      setBreathPhase(phases[phase]);
    }, 4000);

    setTimeout(
      () => {
        clearInterval(interval);
      },
      breakDuration * 60 * 1000 + 1000,
    );
  };

  const prompt = mindfulnessPrompts[currentPromptIdx];

  const breathLabels = {
    inhale: {
      text: "Breathe In...",
      hint: "Slowly fill your lungs with fresh air",
    },
    hold: { text: "Hold...", hint: "Pause and feel the stillness" },
    exhale: {
      text: "Breathe Out...",
      hint: "Release tension with each exhale",
    },
  };

  return (
    <div data-ocid="mindfulness.page" className="space-y-6">
      <div className="float-in">
        <h1 className="font-display text-3xl font-semibold text-foreground">
          Mindfulness &amp; Breaks
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gentle reminders to pause, breathe, and reconnect with the present
        </p>
      </div>

      {/* Break reminders settings */}
      <div className="glass-card rounded-2xl p-6 space-y-6 float-in stagger-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/12 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground">
                Break Reminders
              </h2>
              <p className="text-xs text-muted-foreground">
                Get gentle nudges to take a break
              </p>
            </div>
          </div>
          <Switch
            checked={remindersEnabled}
            onCheckedChange={(v) => {
              setRemindersEnabled(v);
              toast(v ? "Break reminders enabled 🌿" : "Reminders paused");
            }}
            data-ocid="mindfulness.toggle"
          />
        </div>

        <div
          className={`space-y-5 transition-opacity ${remindersEnabled ? "opacity-100" : "opacity-40 pointer-events-none"}`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Reminder frequency</Label>
              <span className="text-sm font-semibold text-primary">
                Every {frequency} minutes
              </span>
            </div>
            <Slider
              min={10}
              max={120}
              step={5}
              value={[frequency]}
              onValueChange={([v]) => setFrequency(v)}
              data-ocid="mindfulness.frequency_input"
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>10 min</span>
              <span>2 hours</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Break duration</Label>
              <span className="text-sm font-semibold text-primary">
                {breakDuration} minutes
              </span>
            </div>
            <Slider
              min={1}
              max={20}
              step={1}
              value={[breakDuration]}
              onValueChange={([v]) => setBreakDuration(v)}
              data-ocid="mindfulness.duration_input"
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1 min</span>
              <span>20 min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Preview break CTA */}
      <div
        className="glass-card rounded-2xl p-6 float-in stagger-2 text-center"
        style={{ background: "oklch(0.94 0.06 145 / 0.5)" }}
      >
        <div className="text-4xl mb-3">🌬️</div>
        <h2 className="font-display text-xl font-semibold text-foreground">
          Try a Mindful Moment
        </h2>
        <p className="text-sm text-muted-foreground mt-2 mb-5 max-w-sm mx-auto">
          Experience a guided breathing exercise with a calming nature prompt.
          Just {breakDuration} minute{breakDuration !== 1 ? "s" : ""} to reset.
        </p>
        <Button
          onClick={startBreak}
          className="bg-primary/90 hover:bg-primary gap-2 px-6"
          data-ocid="mindfulness.preview_button"
        >
          <Wind className="w-4 h-4" />
          Preview a Break
        </Button>
      </div>

      {/* Prompt library */}
      <div className="glass-card rounded-2xl p-6 float-in stagger-3">
        <div className="flex items-center gap-2 mb-5">
          <Eye className="w-4 h-4 text-primary" />
          <h2 className="font-display text-base font-semibold text-foreground">
            Break Prompt Library
          </h2>
        </div>
        <div className="space-y-3">
          {mindfulnessPrompts.map((p) => (
            <div
              key={p.id}
              className="flex gap-3 p-4 rounded-xl bg-primary/6 border border-primary/15 hover:bg-primary/10 transition-colors"
            >
              <span className="text-xl flex-shrink-0">{p.emoji}</span>
              <p className="text-sm text-foreground leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-xs text-muted-foreground py-4 float-in">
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

      {/* Fullscreen break overlay */}
      {showBreak && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-8"
          style={{ background: "oklch(0.12 0.04 145 / 0.95)" }}
        >
          <div
            className="w-40 h-40 rounded-full mb-8 breathing-circle flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle, oklch(0.68 0.14 145 / 0.85), oklch(0.42 0.1 145 / 0.35))",
            }}
          >
            <span className="text-5xl">{prompt.emoji}</span>
          </div>

          <div className="text-center mb-6">
            <h2 className="font-display text-3xl font-semibold text-white mb-2">
              {breathLabels[breathPhase].text}
            </h2>
            <p className="text-green-300 text-sm">
              {breathLabels[breathPhase].hint}
            </p>
          </div>

          <div
            className="max-w-sm text-center rounded-2xl px-6 py-5 mb-8"
            style={{
              background: "oklch(0.25 0.06 145 / 0.6)",
              border: "1px solid oklch(0.5 0.1 145 / 0.3)",
            }}
          >
            <p className="text-green-100 text-sm leading-relaxed italic">
              &ldquo;{prompt.text}&rdquo;
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => setShowBreak(false)}
            className="border-white/25 text-white hover:bg-white/10 hover:text-white"
          >
            I feel refreshed ✨
          </Button>

          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {LEAF_PARTICLES.map((leaf, i) => (
              <div
                key={leaf.id}
                className="absolute text-xl opacity-20 animate-bounce"
                style={{
                  left: `${15 + i * 18}%`,
                  top: `${10 + (i % 3) * 25}%`,
                  animationDelay: `${i * 0.7}s`,
                  animationDuration: `${3 + i * 0.5}s`,
                }}
              >
                {leaf.emoji}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

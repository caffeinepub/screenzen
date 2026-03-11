export interface AppUsage {
  id: string;
  name: string;
  category: string;
  icon: string;
  usedMinutes: number;
  limitMinutes: number | null;
  enabled: boolean;
  color: string;
}

export interface BlockedSite {
  id: string;
  url: string;
  category: "adult" | "social" | "gaming" | "custom";
  enabled: boolean;
}

export interface Schedule {
  id: string;
  name: string;
  startHour: number;
  startMin: number;
  endHour: number;
  endMin: number;
  days: boolean[];
  active: boolean;
  icon: string;
}

export const sampleApps: AppUsage[] = [
  {
    id: "1",
    name: "Instagram",
    category: "Social",
    icon: "📸",
    usedMinutes: 134,
    limitMinutes: 60,
    enabled: true,
    color: "oklch(0.72 0.18 10)",
  },
  {
    id: "2",
    name: "YouTube",
    category: "Entertainment",
    icon: "▶️",
    usedMinutes: 105,
    limitMinutes: 120,
    enabled: true,
    color: "oklch(0.62 0.2 27)",
  },
  {
    id: "3",
    name: "TikTok",
    category: "Social",
    icon: "🎵",
    usedMinutes: 45,
    limitMinutes: 30,
    enabled: true,
    color: "oklch(0.58 0.18 210)",
  },
  {
    id: "4",
    name: "Twitter / X",
    category: "Social",
    icon: "🐦",
    usedMinutes: 32,
    limitMinutes: 30,
    enabled: true,
    color: "oklch(0.6 0.14 220)",
  },
  {
    id: "5",
    name: "Safari",
    category: "Browser",
    icon: "🧭",
    usedMinutes: 80,
    limitMinutes: null,
    enabled: false,
    color: "oklch(0.65 0.1 200)",
  },
];

export const sampleBlocklist: BlockedSite[] = [
  { id: "1", url: "pornhub.com", category: "adult", enabled: true },
  { id: "2", url: "xvideos.com", category: "adult", enabled: true },
  { id: "3", url: "facebook.com", category: "social", enabled: true },
];

export const sampleSchedules: Schedule[] = [
  {
    id: "1",
    name: "Bedtime Mode",
    startHour: 22,
    startMin: 0,
    endHour: 7,
    endMin: 0,
    days: [true, true, true, true, true, true, true],
    active: true,
    icon: "🌙",
  },
  {
    id: "2",
    name: "Work Focus",
    startHour: 9,
    startMin: 0,
    endHour: 17,
    endMin: 0,
    days: [false, true, true, true, true, true, false],
    active: true,
    icon: "🌿",
  },
];

export const mindfulnessPrompts = [
  {
    id: "1",
    text: "Close your eyes and take three slow, deep breaths. Feel the gentle rhythm of your body.",
    emoji: "🌬️",
  },
  {
    id: "2",
    text: "Imagine you're standing in a quiet forest. Hear the leaves rustle and feel the soft earth beneath you.",
    emoji: "🌲",
  },
  {
    id: "3",
    text: "Look away from your screen and find something green. Let the color soothe your eyes.",
    emoji: "🌿",
  },
  {
    id: "4",
    text: "Stretch your arms gently overhead, then let them fall. Release any tension in your shoulders.",
    emoji: "🌅",
  },
  {
    id: "5",
    text: "Notice five things you can see around you. Take a moment to appreciate the present moment.",
    emoji: "👁️",
  },
  {
    id: "6",
    text: "Drink a glass of water slowly. Feel grateful for the simple nourishment it provides.",
    emoji: "💧",
  },
];

export const DAILY_GOAL_MINUTES = 180;
export const TODAY_USED_MINUTES = 396; // 6h 36m
export const CURRENT_STREAK = 5;

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AppUsageRecord {
    timeLimit?: bigint;
    appName: string;
    dailyTimeSpent: bigint;
    category: string;
}
export interface ScreenTimeLog {
    date: Time;
    appBreakdown: Array<[string, bigint]>;
    totalMinutes: bigint;
}
export type Time = bigint;
export interface MindfulnessSettings {
    enabled: boolean;
    frequency: bigint;
    breakDuration: bigint;
}
export interface BlocklistEntry {
    url: string;
    enabled: boolean;
    category: string;
}
export interface UserProfile {
    mindfulnessSettings: MindfulnessSettings;
    socialMediaBlocking: boolean;
    dailyScreenTimeGoal: bigint;
    adultContentBlocking: boolean;
}
export interface FocusSchedule {
    startTime: bigint;
    active: boolean;
    endTime: bigint;
    name: string;
    daysOfWeek: Array<boolean>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAppUsageRecord(record: AppUsageRecord): Promise<void>;
    addFocusSchedule(schedule: FocusSchedule): Promise<void>;
    addScreenTimeLog(log: ScreenTimeLog): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAppUsageRecords(): Promise<Array<AppUsageRecord>>;
    getBlocklist(): Promise<Array<BlocklistEntry>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFocusSchedules(): Promise<Array<FocusSchedule>>;
    getScreenTimeLogs(): Promise<Array<ScreenTimeLog>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBlocklistEntry(entry: BlocklistEntry): Promise<void>;
}

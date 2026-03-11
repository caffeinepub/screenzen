import List "mo:core/List";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  type AppUsageRecord = {
    appName : Text;
    category : Text;
    dailyTimeSpent : Nat;
    timeLimit : ?Nat;
  };

  type BlocklistEntry = {
    url : Text;
    category : Text;
    enabled : Bool;
  };

  type FocusSchedule = {
    name : Text;
    startTime : Nat; // In minutes from midnight
    endTime : Nat;
    daysOfWeek : [Bool]; // 7-element array for days
    active : Bool;
  };

  type MindfulnessSettings = {
    frequency : Nat;
    breakDuration : Nat;
    enabled : Bool;
  };

  type ScreenTimeLog = {
    date : Time.Time;
    totalMinutes : Nat;
    appBreakdown : [(Text, Nat)];
  };

  type UserProfile = {
    dailyScreenTimeGoal : Nat;
    adultContentBlocking : Bool;
    socialMediaBlocking : Bool;
    mindfulnessSettings : MindfulnessSettings;
  };

  module BlocklistEntry {
    public func compare(a : BlocklistEntry, b : BlocklistEntry) : Order.Order {
      Text.compare(a.url, b.url);
    };
  };

  module FocusSchedule {
    public func compare(a : FocusSchedule, b : FocusSchedule) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  module AppUsageRecord {
    public func compare(a : AppUsageRecord, b : AppUsageRecord) : Order.Order {
      Text.compare(a.appName, b.appName);
    };
  };

  let profiles = Map.empty<Principal, UserProfile>();
  let appUsages = Map.empty<Principal, List.List<AppUsageRecord>>();
  let blocklists = Map.empty<Principal, List.List<BlocklistEntry>>();
  let focusSchedules = Map.empty<Principal, List.List<FocusSchedule>>();
  let logs = Map.empty<Principal, List.List<ScreenTimeLog>>();

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Profile management
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    profiles.add(caller, profile);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
    };
    profiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    profiles.get(user);
  };

  // App Usage Records
  public shared ({ caller }) func addAppUsageRecord(record : AppUsageRecord) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add app usage records");
    };
    let existing = switch (appUsages.get(caller)) {
      case (null) { List.empty<AppUsageRecord>() };
      case (?list) { list };
    };
    existing.add(record);
    appUsages.add(caller, existing);
  };

  public query ({ caller }) func getAppUsageRecords() : async [AppUsageRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get app usage records");
    };
    let records = switch (appUsages.get(caller)) {
      case (null) { List.empty<AppUsageRecord>() };
      case (?list) { list };
    };
    records.values().toArray().sort();
  };

  // Blocklist
  public shared ({ caller }) func updateBlocklistEntry(entry : BlocklistEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update blocklist entries");
    };
    let existing = switch (blocklists.get(caller)) {
      case (null) { List.empty<BlocklistEntry>() };
      case (?list) { list };
    };
    let filtered = existing.filter(func(e) { e.url != entry.url });
    filtered.add(entry);
    blocklists.add(caller, filtered);
  };

  public query ({ caller }) func getBlocklist() : async [BlocklistEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get blocklist");
    };
    let entries = switch (blocklists.get(caller)) {
      case (null) { List.empty<BlocklistEntry>() };
      case (?list) { list };
    };
    entries.values().toArray().sort();
  };

  // Focus schedules
  public shared ({ caller }) func addFocusSchedule(schedule : FocusSchedule) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add focus schedules");
    };
    let existing = switch (focusSchedules.get(caller)) {
      case (null) { List.empty<FocusSchedule>() };
      case (?list) { list };
    };
    existing.add(schedule);
    focusSchedules.add(caller, existing);
  };

  public query ({ caller }) func getFocusSchedules() : async [FocusSchedule] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get focus schedules");
    };
    let schedules = switch (focusSchedules.get(caller)) {
      case (null) { List.empty<FocusSchedule>() };
      case (?list) { list };
    };
    schedules.values().toArray().sort();
  };

  // Screen time logs
  public shared ({ caller }) func addScreenTimeLog(log : ScreenTimeLog) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add screen time logs");
    };
    let existing = switch (logs.get(caller)) {
      case (null) { List.empty<ScreenTimeLog>() };
      case (?list) { list };
    };
    existing.add(log);
    logs.add(caller, existing);
  };

  public query ({ caller }) func getScreenTimeLogs() : async [ScreenTimeLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get screen time logs");
    };
    let logsList = switch (logs.get(caller)) {
      case (null) { List.empty<ScreenTimeLog>() };
      case (?list) { list };
    };
    logsList.toArray();
  };
};

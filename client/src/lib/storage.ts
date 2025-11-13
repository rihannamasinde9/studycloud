import { UserSettings, userSettingsSchema, DEFAULT_REWARDS, DEFAULT_SUBJECTS } from "@shared/schema";
import { nanoid } from "nanoid";

const STORAGE_KEY = "studycloud_userSettings";

export const storage = {
  getUserSettings(): UserSettings {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        return this.getDefaultSettings();
      }
      return userSettingsSchema.parse(JSON.parse(stored));
    } catch (error) {
      console.error("Error loading user settings:", error);
      return this.getDefaultSettings();
    }
  },

  saveUserSettings(settings: UserSettings): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error("Error saving user settings:", error);
    }
  },

  getDefaultSettings(): UserSettings {
    return {
      hasCompletedOnboarding: false,
      streakGoal: 7,
      subjects: DEFAULT_SUBJECTS.map(s => ({ ...s, id: nanoid() })),
      totalPoints: 0,
      currentStreak: 0,
      longestStreak: 0,
      studyDates: [],
      sessions: [],
      rewards: DEFAULT_REWARDS.map(r => ({ ...r, id: nanoid() })),
      unlockedStreakMilestones: [],
    };
  },

  resetUserSettings(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};

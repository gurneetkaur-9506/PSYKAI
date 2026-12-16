export interface PersonalCollection {
  id: string;
  name: string;
  description: string;
  resourceIds: string[];
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  biography: string;
}

export interface RecommendationPreferences {
  includeResearch: boolean;
  includeFiction: boolean;
  includeLongForm: boolean;
}

export interface PersonalSettings {
  emailUpdates: boolean;
  weeklyDigest: boolean;
  saveHistory: boolean;
  personaliseRecommendations: boolean;
}

export interface LocalData {
  bookmarks: string[];
  favorites: string[];
  collections: PersonalCollection[];
  interests: string[];
  formats: string[];
  profile: UserProfile;
  preferences: RecommendationPreferences;
  settings: PersonalSettings;
}

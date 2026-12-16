"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  LocalData,
  PersonalCollection,
  PersonalSettings,
  RecommendationPreferences,
  UserProfile,
} from "@/types/local-data";

const storageKey = "psykai:frontend:v1";
const legacyBookmarksKey = "psykai:bookmarks";

const initialData: LocalData = {
  bookmarks: [],
  favorites: [],
  collections: [],
  interests: [],
  formats: [],
  profile: { name: "", email: "", biography: "" },
  preferences: {
    includeResearch: true,
    includeFiction: true,
    includeLongForm: true,
  },
  settings: {
    emailUpdates: false,
    weeklyDigest: false,
    saveHistory: true,
    personaliseRecommendations: true,
  },
};

interface LocalDataContextValue {
  data: LocalData;
  hydrated: boolean;
  storageError: string;
  toggleBookmark: (resourceId: string) => void;
  toggleFavorite: (resourceId: string) => void;
  createCollection: (name: string, description?: string) => string;
  renameCollection: (id: string, name: string) => void;
  deleteCollection: (id: string) => void;
  toggleCollectionResource: (id: string, resourceId: string) => void;
  setInterests: (interests: string[]) => void;
  setFormats: (formats: string[]) => void;
  updateProfile: (profile: UserProfile) => void;
  updatePreferences: (preferences: RecommendationPreferences) => void;
  updateSettings: (settings: PersonalSettings) => void;
  clearPersonalData: () => void;
}

const LocalDataContext = createContext<LocalDataContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function readLocalData(value: unknown): LocalData {
  if (!isRecord(value)) {
    throw new Error("Saved PSYKAI data must be an object.");
  }

  if (
    !isStringArray(value.bookmarks) ||
    !isStringArray(value.favorites) ||
    !isStringArray(value.interests) ||
    !isStringArray(value.formats) ||
    !Array.isArray(value.collections) ||
    !isRecord(value.profile) ||
    !isRecord(value.preferences) ||
    !isRecord(value.settings)
  ) {
    throw new Error("Saved PSYKAI data has an unexpected format.");
  }

  const collections = value.collections.map((item): PersonalCollection => {
    if (
      !isRecord(item) ||
      typeof item.id !== "string" ||
      typeof item.name !== "string" ||
      typeof item.description !== "string" ||
      !isStringArray(item.resourceIds) ||
      typeof item.createdAt !== "string"
    ) {
      throw new Error("A saved collection has an unexpected format.");
    }

    return {
      id: item.id,
      name: item.name,
      description: item.description,
      resourceIds: item.resourceIds,
      createdAt: item.createdAt,
    };
  });

  const profile = value.profile;
  const preferences = value.preferences;
  const settings = value.settings;
  if (
    typeof profile.name !== "string" ||
    typeof profile.email !== "string" ||
    typeof profile.biography !== "string" ||
    typeof preferences.includeResearch !== "boolean" ||
    typeof preferences.includeFiction !== "boolean" ||
    typeof preferences.includeLongForm !== "boolean" ||
    typeof settings.emailUpdates !== "boolean" ||
    typeof settings.weeklyDigest !== "boolean" ||
    typeof settings.saveHistory !== "boolean" ||
    typeof settings.personaliseRecommendations !== "boolean"
  ) {
    throw new Error("Saved profile or preference data has an unexpected format.");
  }

  return {
    bookmarks: value.bookmarks,
    favorites: value.favorites,
    collections,
    interests: value.interests,
    formats: value.formats,
    profile: {
      name: profile.name,
      email: profile.email,
      biography: profile.biography,
    },
    preferences: {
      includeResearch: preferences.includeResearch,
      includeFiction: preferences.includeFiction,
      includeLongForm: preferences.includeLongForm,
    },
    settings: {
      emailUpdates: settings.emailUpdates,
      weeklyDigest: settings.weeklyDigest,
      saveHistory: settings.saveHistory,
      personaliseRecommendations: settings.personaliseRecommendations,
    },
  };
}

function getCollectionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `collection-${Date.now()}`;
}

export function LocalDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<LocalData>(initialData);
  const [hydrated, setHydrated] = useState(false);
  const [storageError, setStorageError] = useState("");
  const dataRef = useRef(initialData);
  const loadFailedRef = useRef(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved !== null) {
        const parsed = readLocalData(JSON.parse(saved));
        dataRef.current = parsed;
        setData(parsed);
      } else {
        const oldBookmarks = window.localStorage.getItem(legacyBookmarksKey);
        if (oldBookmarks !== null) {
          const parsed: unknown = JSON.parse(oldBookmarks);
          if (
            !Array.isArray(parsed) ||
            !parsed.every((item): item is string => typeof item === "string")
          ) {
            throw new Error("Saved bookmarks have an unexpected format.");
          }
          const migrated = { ...dataRef.current, bookmarks: parsed };
          dataRef.current = migrated;
          setData(migrated);
          window.localStorage.setItem(storageKey, JSON.stringify(migrated));
        }
      }
    } catch (error) {
      console.error("Unable to load PSYKAI local data.", error);
      loadFailedRef.current = true;
      setStorageError(
        "Saved preferences could not be read. You can continue, but local changes may not persist.",
      );
    } finally {
      setHydrated(true);
    }
  }, []);

  const applyUpdate = useCallback(
    (update: (current: LocalData) => LocalData) => {
      const next = update(dataRef.current);
      dataRef.current = next;
      setData(next);
      if (loadFailedRef.current) return;

      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
        setStorageError("");
      } catch (error) {
        console.error("Unable to save PSYKAI local data.", error);
        setStorageError(
          "Your latest changes could not be saved in this browser.",
        );
      }
    },
    [],
  );

  const toggleBookmark = useCallback((resourceId: string) => {
    applyUpdate((current) => ({
      ...current,
      bookmarks: current.bookmarks.includes(resourceId)
        ? current.bookmarks.filter((id) => id !== resourceId)
        : [...current.bookmarks, resourceId],
    }));
  }, [applyUpdate]);

  const toggleFavorite = useCallback((resourceId: string) => {
    applyUpdate((current) => ({
      ...current,
      favorites: current.favorites.includes(resourceId)
        ? current.favorites.filter((id) => id !== resourceId)
        : [...current.favorites, resourceId],
    }));
  }, [applyUpdate]);

  const createCollection = useCallback((name: string, description = "") => {
    const id = getCollectionId();
    const collection: PersonalCollection = {
      id,
      name: name.trim(),
      description: description.trim(),
      resourceIds: [],
      createdAt: new Date().toISOString(),
    };
    applyUpdate((current) => ({
      ...current,
      collections: [...current.collections, collection],
    }));
    return id;
  }, [applyUpdate]);

  const renameCollection = useCallback((id: string, name: string) => {
    applyUpdate((current) => ({
      ...current,
      collections: current.collections.map((collection) =>
        collection.id === id ? { ...collection, name: name.trim() } : collection,
      ),
    }));
  }, [applyUpdate]);

  const deleteCollection = useCallback((id: string) => {
    applyUpdate((current) => ({
      ...current,
      collections: current.collections.filter((collection) => collection.id !== id),
    }));
  }, [applyUpdate]);

  const toggleCollectionResource = useCallback(
    (id: string, resourceId: string) => {
      applyUpdate((current) => ({
        ...current,
        collections: current.collections.map((collection) =>
          collection.id !== id
            ? collection
            : {
                ...collection,
                resourceIds: collection.resourceIds.includes(resourceId)
                  ? collection.resourceIds.filter((item) => item !== resourceId)
                  : [...collection.resourceIds, resourceId],
              },
        ),
      }));
    },
    [applyUpdate],
  );

  const setInterests = useCallback((interests: string[]) => {
    applyUpdate((current) => ({ ...current, interests }));
  }, [applyUpdate]);

  const setFormats = useCallback((formats: string[]) => {
    applyUpdate((current) => ({ ...current, formats }));
  }, [applyUpdate]);

  const updateProfile = useCallback((profile: UserProfile) => {
    applyUpdate((current) => ({ ...current, profile }));
  }, [applyUpdate]);

  const updatePreferences = useCallback(
    (preferences: RecommendationPreferences) => {
      applyUpdate((current) => ({ ...current, preferences }));
    },
    [applyUpdate],
  );

  const updateSettings = useCallback((settings: PersonalSettings) => {
    applyUpdate((current) => ({ ...current, settings }));
  }, [applyUpdate]);

  const clearPersonalData = useCallback(() => {
    dataRef.current = initialData;
    setData(initialData);
    loadFailedRef.current = false;
    try {
      window.localStorage.removeItem(storageKey);
      window.localStorage.removeItem(legacyBookmarksKey);
      setStorageError("");
    } catch (error) {
      console.error("Unable to clear legacy PSYKAI bookmarks.", error);
      setStorageError("Some saved data could not be cleared from this browser.");
    }
  }, []);

  const contextValue = useMemo(
    () => ({
      data,
      hydrated,
      storageError,
      toggleBookmark,
      toggleFavorite,
      createCollection,
      renameCollection,
      deleteCollection,
      toggleCollectionResource,
      setInterests,
      setFormats,
      updateProfile,
      updatePreferences,
      updateSettings,
      clearPersonalData,
    }),
    [
      data,
      hydrated,
      storageError,
      toggleBookmark,
      toggleFavorite,
      createCollection,
      renameCollection,
      deleteCollection,
      toggleCollectionResource,
      setInterests,
      setFormats,
      updateProfile,
      updatePreferences,
      updateSettings,
      clearPersonalData,
    ],
  );

  return (
    <LocalDataContext.Provider value={contextValue}>
      {children}
    </LocalDataContext.Provider>
  );
}

export function useLocalData() {
  const context = useContext(LocalDataContext);
  if (!context) {
    throw new Error("useLocalData must be used within LocalDataProvider.");
  }
  return context;
}

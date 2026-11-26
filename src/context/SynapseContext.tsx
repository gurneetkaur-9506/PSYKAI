import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  DataViewMode,
  DiscoveryPillar,
  DiscoveryQuestion,
  GuidanceArticle,
  MasteryHabit,
  ReflectionEntry,
  UserProfile,
} from '../types/synapse';
import {
  MOCK_DISCOVERY_PILLARS,
  MOCK_DISCOVERY_QUESTIONS,
  MOCK_GUIDANCE_ARTICLES,
  MOCK_HABITS,
  MOCK_REFLECTIONS,
  MOCK_USER_PROFILE,
} from '../data/mockData';

interface ToastState {
  id: number;
  message: string;
  tone: 'info' | 'success' | 'error';
}

interface SynapseContextValue {
  viewMode: DataViewMode;
  setViewMode: (mode: DataViewMode) => void;
  triggerLoadingRefresh: () => void;
  resetMockData: () => void;

  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;

  reflections: ReflectionEntry[];
  addReflection: (entry: Omit<ReflectionEntry, 'id'>) => void;
  updateReflection: (id: string, patch: Partial<ReflectionEntry>) => void;
  deleteReflection: (id: string) => void;

  habits: MasteryHabit[];
  toggleHabitToday: (id: string) => void;
  addHabit: (habit: Omit<MasteryHabit, 'id' | 'streakDays' | 'completedThisWeek' | 'completedToday' | 'lastCompletedDate'>) => void;
  deleteHabit: (id: string) => void;

  pillars: DiscoveryPillar[];
  questions: DiscoveryQuestion[];
  updateQuestionValue: (id: string, value: number) => void;
  applyAssessmentToPillars: () => void;

  guides: GuidanceArticle[];
  toggleBookmarkGuide: (id: string) => void;

  isReflectionModalOpen: boolean;
  setIsReflectionModalOpen: (open: boolean) => void;
  prefilledPrompt: string | null;
  openNewReflectionWithPrompt: (prompt?: string) => void;

  toast: ToastState | null;
  showToast: (message: string, tone?: 'info' | 'success' | 'error') => void;
  dismissToast: () => void;
}

const SynapseContext = createContext<SynapseContextValue | undefined>(undefined);

export function SynapseProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = useState<DataViewMode>('ready');
  const [profile, setProfile] = useState<UserProfile>(MOCK_USER_PROFILE);
  const [reflections, setReflections] = useState<ReflectionEntry[]>(MOCK_REFLECTIONS);
  const [habits, setHabits] = useState<MasteryHabit[]>(MOCK_HABITS);
  const [pillars, setPillars] = useState<DiscoveryPillar[]>(MOCK_DISCOVERY_PILLARS);
  const [questions, setQuestions] = useState<DiscoveryQuestion[]>(MOCK_DISCOVERY_QUESTIONS);
  const [guides, setGuides] = useState<GuidanceArticle[]>(MOCK_GUIDANCE_ARTICLES);

  const [isReflectionModalOpen, setIsReflectionModalOpen] = useState(false);
  const [prefilledPrompt, setPrefilledPrompt] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string, tone: 'info' | 'success' | 'error' = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3400);
    return () => clearTimeout(timer);
  }, [toast]);

  const triggerLoadingRefresh = useCallback(() => {
    setViewMode('loading');
    setTimeout(() => {
      setViewMode('ready');
      showToast('Mock workspace data refreshed', 'success');
    }, 650);
  }, [showToast]);

  const resetMockData = useCallback(() => {
    setViewMode('loading');
    setTimeout(() => {
      setProfile(MOCK_USER_PROFILE);
      setReflections(MOCK_REFLECTIONS);
      setHabits(MOCK_HABITS);
      setPillars(MOCK_DISCOVERY_PILLARS);
      setQuestions(MOCK_DISCOVERY_QUESTIONS);
      setGuides(MOCK_GUIDANCE_ARTICLES);
      setViewMode('ready');
      showToast('Restored illustrative mock dataset', 'success');
    }, 450);
  }, [showToast]);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setProfile((prev) => ({ ...prev, ...patch }));
      showToast('Preferences updated locally', 'success');
    },
    [showToast]
  );

  const addReflection = useCallback(
    (entry: Omit<ReflectionEntry, 'id'>) => {
      const newEntry: ReflectionEntry = {
        ...entry,
        id: `ref-${Date.now()}`,
      };
      setReflections((prev) => [newEntry, ...prev]);
      if (viewMode === 'empty') setViewMode('ready');
      showToast('Reflection saved to journal', 'success');
    },
    [showToast, viewMode]
  );

  const updateReflection = useCallback(
    (id: string, patch: Partial<ReflectionEntry>) => {
      setReflections((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
      showToast('Reflection updated', 'success');
    },
    [showToast]
  );

  const deleteReflection = useCallback(
    (id: string) => {
      setReflections((prev) => prev.filter((r) => r.id !== id));
      showToast('Reflection removed', 'info');
    },
    [showToast]
  );

  const toggleHabitToday = useCallback(
    (id: string) => {
      setHabits((prev) =>
        prev.map((h) => {
          if (h.id !== id) return h;
          const nextDone = !h.completedToday;
          return {
            ...h,
            completedToday: nextDone,
            streakDays: nextDone ? h.streakDays + 1 : Math.max(0, h.streakDays - 1),
            completedThisWeek: nextDone
              ? Math.min(h.targetPerWeek, h.completedThisWeek + 1)
              : Math.max(0, h.completedThisWeek - 1),
            lastCompletedDate: nextDone ? '2026-11-26' : h.lastCompletedDate,
          };
        })
      );
    },
    []
  );

  const addHabit = useCallback(
    (
      habit: Omit<
        MasteryHabit,
        'id' | 'streakDays' | 'completedThisWeek' | 'completedToday' | 'lastCompletedDate'
      >
    ) => {
      const newHabit: MasteryHabit = {
        ...habit,
        id: `hab-${Date.now()}`,
        streakDays: 0,
        completedThisWeek: 0,
        completedToday: false,
        lastCompletedDate: '—',
      };
      setHabits((prev) => [newHabit, ...prev]);
      if (viewMode === 'empty') setViewMode('ready');
      showToast('Practice added to Self-Mastery', 'success');
    },
    [showToast, viewMode]
  );

  const deleteHabit = useCallback(
    (id: string) => {
      setHabits((prev) => prev.filter((h) => h.id !== id));
      showToast('Practice removed', 'info');
    },
    [showToast]
  );

  const updateQuestionValue = useCallback((id: string, value: number) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, value } : q)));
  }, []);

  const applyAssessmentToPillars = useCallback(() => {
    setPillars((prev) =>
      prev.map((p) => {
        const match = questions.find((q) => q.pillar === p.pillar);
        if (!match) return p;
        return {
          ...p,
          score: match.value * 10,
        };
      })
    );
    showToast('Self-discovery profile updated', 'success');
  }, [questions, showToast]);

  const toggleBookmarkGuide = useCallback((id: string) => {
    setGuides((prev) =>
      prev.map((g) => (g.id === id ? { ...g, bookmarked: !g.bookmarked } : g))
    );
  }, []);

  const openNewReflectionWithPrompt = useCallback((prompt?: string) => {
    setPrefilledPrompt(prompt ?? null);
    setIsReflectionModalOpen(true);
  }, []);

  return (
    <SynapseContext.Provider
      value={{
        viewMode,
        setViewMode,
        triggerLoadingRefresh,
        resetMockData,
        profile,
        updateProfile,
        reflections,
        addReflection,
        updateReflection,
        deleteReflection,
        habits,
        toggleHabitToday,
        addHabit,
        deleteHabit,
        pillars,
        questions,
        updateQuestionValue,
        applyAssessmentToPillars,
        guides,
        toggleBookmarkGuide,
        isReflectionModalOpen,
        setIsReflectionModalOpen,
        prefilledPrompt,
        openNewReflectionWithPrompt,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </SynapseContext.Provider>
  );
}

export function useSynapse() {
  const ctx = useContext(SynapseContext);
  if (!ctx) {
    throw new Error('useSynapse must be used within a SynapseProvider');
  }
  return ctx;
}

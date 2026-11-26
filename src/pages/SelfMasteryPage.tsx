import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useSynapse } from '../context/SynapseContext';
import { HabitCategory } from '../types/synapse';
import { MOCK_WEEKLY_CADENCE } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { HabitConsistencyChart } from '../components/charts/HabitConsistencyChart';

const CATEGORIES: ('All' | HabitCategory)[] = [
  'All',
  'Mindset',
  'Emotional Regulation',
  'Deep Focus',
  'Boundaries',
];

export function SelfMasteryPage() {
  const {
    viewMode,
    triggerLoadingRefresh,
    resetMockData,
    habits,
    toggleHabitToday,
    addHabit,
    deleteHabit,
  } = useSynapse();

  const [selectedCategory, setSelectedCategory] = useState<'All' | HabitCategory>('All');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<HabitCategory>('Mindset');
  const [newCue, setNewCue] = useState('');
  const [newTarget, setNewTarget] = useState(5);
  const [formError, setFormError] = useState('');

  const filteredHabits = useMemo(() => {
    if (selectedCategory === 'All') return habits;
    return habits.filter((h) => h.category === selectedCategory);
  }, [habits, selectedCategory]);

  if (viewMode === 'loading') {
    return <LoadingState label="Loading self-mastery practices..." />;
  }

  if (viewMode === 'error') {
    return <ErrorState onRetry={triggerLoadingRefresh} onReset={resetMockData} />;
  }

  if (viewMode === 'empty' || habits.length === 0) {
    return (
      <>
        <EmptyState
          title="No daily practices configured"
          description="Anchor your self-mastery routine with small, repeatable rituals tied to clear daily cues."
          actionLabel="Add First Practice"
          onAction={() => setIsAddOpen(true)}
          secondaryLabel="Restore Sample Practices"
          onSecondaryAction={resetMockData}
          icon={<Sparkles className="w-6 h-6" />}
        />
        <Modal
          open={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          title="New Self-Mastery Practice"
          subtitle="Define a clear behavioral cue and weekly cadence."
          maxWidthClass="max-w-lg"
        >
          <HabitForm
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newCategory={newCategory}
            setNewCategory={setNewCategory}
            newCue={newCue}
            setNewCue={setNewCue}
            newTarget={newTarget}
            setNewTarget={setNewTarget}
            formError={formError}
            onCancel={() => setIsAddOpen(false)}
            onSubmit={(e) => {
              e.preventDefault();
              if (!newTitle.trim() || !newCue.trim()) {
                setFormError('Please provide both a practice name and a daily cue.');
                return;
              }
              addHabit({
                title: newTitle.trim(),
                category: newCategory,
                cue: newCue.trim(),
                targetPerWeek: newTarget,
              });
              setNewTitle('');
              setNewCue('');
              setFormError('');
              setIsAddOpen(false);
            }}
          />
        </Modal>
      </>
    );
  }

  const completedToday = habits.filter((h) => h.completedToday).length;
  const totalWeeklyDone = habits.reduce((sum, h) => sum + h.completedThisWeek, 0);
  const totalWeeklyTarget = habits.reduce((sum, h) => sum + h.targetPerWeek, 0);
  const weeklyRate = totalWeeklyTarget ? Math.round((totalWeeklyDone / totalWeeklyTarget) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#10B981]">
            Self-Mastery · {completedToday}/{habits.length} completed today
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]">
            Daily Practices &amp; Habit Architecture
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            Build sustainable consistency through cue-anchored practices rather than willpower spikes.
          </p>
        </div>

        <Button variant="primary" onClick={() => setIsAddOpen(true)}>
          <Plus className="w-4 h-4" />
          <span>Add Practice</span>
        </Button>
      </div>

      {/* Top Grid: Weekly Consistency Chart + Summary Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-8 p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                Weekly Practice Cadence
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Planned vs. completed daily rituals (illustrative mock week)
              </p>
            </div>
            <span className="font-mono text-sm text-[#00D4FF] tabular-nums">
              {weeklyRate}% weekly adherence
            </span>
          </div>
          <HabitConsistencyChart data={MOCK_WEEKLY_CADENCE} height={230} />
        </Card>

        <Card className="lg:col-span-4 p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
              Consistency Snapshot
            </h3>
            <p className="text-xs text-[#94A3B8] mt-1">
              Focus on steady repetition across your core pillars.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between py-2.5 border-b border-[#232938]">
                <span className="text-sm text-[#94A3B8]">Completed Today</span>
                <span className="font-mono text-base font-semibold text-[#00D4FF] tabular-nums">
                  {completedToday} / {habits.length}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5 border-b border-[#232938]">
                <span className="text-sm text-[#94A3B8]">Weekly Check-offs</span>
                <span className="font-mono text-base font-semibold text-[#F1F5F9] tabular-nums">
                  {totalWeeklyDone} / {totalWeeklyTarget}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-sm text-[#94A3B8]">Top Active Streak</span>
                <span className="font-mono text-base font-semibold text-[#10B981] tabular-nums">
                  {habits.reduce((m, h) => Math.max(m, h.streakDays), 0)} days
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#64748B]">
            Tip: Click any practice card below to toggle today&apos;s completion.
          </p>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#1D2330] text-[#00D4FF] border border-[#00D4FF]/30'
                : 'bg-[#151922] text-[#94A3B8] border border-[#232938] hover:text-[#F1F5F9]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habit Cards */}
      {filteredHabits.length === 0 ? (
        <EmptyState
          title="No practices in this category"
          description="Select another category or add a new habit anchored to your daily routine."
          actionLabel="Show All Practices"
          onAction={() => setSelectedCategory('All')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredHabits.map((habit) => {
            const pct = Math.min(100, Math.round((habit.completedThisWeek / habit.targetPerWeek) * 100));
            return (
              <Card
                key={habit.id}
                className={`p-5 transition-colors ${
                  habit.completedToday ? 'border-[#10B981]/35 bg-[#151922]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleHabitToday(habit.id)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <span className="mt-0.5 shrink-0">
                      {habit.completedToday ? (
                        <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#64748B] hover:text-[#00D4FF]" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <span className="text-xs font-mono text-[#8B5CF6]">{habit.category}</span>
                      <h4 className="mt-0.5 font-display text-base font-semibold text-[#F1F5F9]">
                        {habit.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#94A3B8]">Cue: {habit.cue}</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteHabit(habit.id)}
                    aria-label={`Remove ${habit.title}`}
                    className="p-1.5 rounded-lg text-[#64748B] hover:text-[#FFB4AB] hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 pt-3 border-t border-[#232938]">
                  <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] tabular-nums mb-1.5">
                    <span>Streak: {habit.streakDays}d</span>
                    <span>
                      This week: {habit.completedThisWeek}/{habit.targetPerWeek} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#0F121A] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#00D4FF] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="New Self-Mastery Practice"
        subtitle="Pair an intentional habit with a reliable daily cue."
        maxWidthClass="max-w-lg"
      >
        <HabitForm
          newTitle={newTitle}
          setNewTitle={setNewTitle}
          newCategory={newCategory}
          setNewCategory={setNewCategory}
          newCue={newCue}
          setNewCue={setNewCue}
          newTarget={newTarget}
          setNewTarget={setNewTarget}
          formError={formError}
          onCancel={() => setIsAddOpen(false)}
          onSubmit={(e) => {
            e.preventDefault();
            if (!newTitle.trim() || !newCue.trim()) {
              setFormError('Please provide both a practice name and a daily cue.');
              return;
            }
            addHabit({
              title: newTitle.trim(),
              category: newCategory,
              cue: newCue.trim(),
              targetPerWeek: newTarget,
            });
            setNewTitle('');
            setNewCue('');
            setFormError('');
            setIsAddOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}

function HabitForm({
  newTitle,
  setNewTitle,
  newCategory,
  setNewCategory,
  newCue,
  setNewCue,
  newTarget,
  setNewTarget,
  formError,
  onCancel,
  onSubmit,
}: {
  newTitle: string;
  setNewTitle: (v: string) => void;
  newCategory: HabitCategory;
  setNewCategory: (v: HabitCategory) => void;
  newCue: string;
  setNewCue: (v: string) => void;
  newTarget: number;
  setNewTarget: (v: number) => void;
  formError: string;
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {formError && (
        <div className="px-4 py-3 rounded-lg bg-[#93000A]/30 border border-[#FFB4AB]/30 text-sm text-[#FFB4AB]">
          {formError}
        </div>
      )}
      <div>
        <label htmlFor="habit-title" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
          Practice Name
        </label>
        <input
          id="habit-title"
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="e.g., Midday Grounding Walk"
          className="w-full h-10 px-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="habit-cat" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
            Category
          </label>
          <select
            id="habit-cat"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as HabitCategory)}
            className="w-full h-10 px-3 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
          >
            <option value="Mindset">Mindset</option>
            <option value="Emotional Regulation">Emotional Regulation</option>
            <option value="Deep Focus">Deep Focus</option>
            <option value="Boundaries">Boundaries</option>
          </select>
        </div>

        <div>
          <label htmlFor="habit-target" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
            Weekly Target ({newTarget} days)
          </label>
          <input
            id="habit-target"
            type="range"
            min={1}
            max={7}
            value={newTarget}
            onChange={(e) => setNewTarget(Number(e.target.value))}
            className="w-full h-10 accent-[#00D4FF] cursor-pointer"
          />
        </div>
      </div>

      <div>
        <label htmlFor="habit-cue" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
          Behavioral Cue
        </label>
        <input
          id="habit-cue"
          type="text"
          value={newCue}
          onChange={(e) => setNewCue(e.target.value)}
          placeholder="e.g., Immediately after lunch"
          className="w-full h-10 px-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
        />
      </div>

      <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#232938]">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Save Practice
        </Button>
      </div>
    </form>
  );
}

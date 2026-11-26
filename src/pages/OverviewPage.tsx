import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Circle, RefreshCw, Sparkles } from 'lucide-react';
import { useSynapse } from '../context/SynapseContext';
import { MOCK_GROWTH_TRENDS } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { GrowthTrajectoryChart } from '../components/charts/GrowthTrajectoryChart';

export function OverviewPage() {
  const {
    viewMode,
    setViewMode,
    triggerLoadingRefresh,
    resetMockData,
    profile,
    reflections,
    habits,
    toggleHabitToday,
    pillars,
    guides,
    openNewReflectionWithPrompt,
  } = useSynapse();

  const [trendRange, setTrendRange] = useState<'7D' | '30D'>('7D');
  const [dailyCheckInMood, setDailyCheckInMood] = useState<string>('Grounded');

  if (viewMode === 'loading') {
    return <LoadingState label="Loading overview workspace..." />;
  }

  if (viewMode === 'error') {
    return <ErrorState onRetry={triggerLoadingRefresh} onReset={resetMockData} />;
  }

  if (viewMode === 'empty' || (reflections.length === 0 && habits.length === 0)) {
    return (
      <EmptyState
        title="Your personal growth workspace is ready"
        description="Start by recording your first guided reflection or restoring the illustrative sample dataset to preview charts and daily rituals."
        actionLabel="Write First Reflection"
        onAction={() => openNewReflectionWithPrompt()}
        secondaryLabel="Restore Sample Data"
        onSecondaryAction={resetMockData}
      />
    );
  }

  const completedTodayCount = habits.filter((h) => h.completedToday).length;
  const avgClarity = reflections.length
    ? (reflections.reduce((acc, r) => acc + r.clarityScore, 0) / reflections.length).toFixed(1)
    : '0.0';
  const topPillar = [...pillars].sort((a, b) => b.score - a.score)[0];
  const longestStreak = habits.reduce((max, h) => Math.max(max, h.streakDays), 0);

  return (
    <div className="space-y-6">
      {/* Header Welcome & Intention Banner */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#00D4FF] tracking-wide">
            Illustrative Mock Data · Local Preview
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F1F5F9] tracking-tight">
            Welcome back, {profile.name.split(' ')[0]}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#94A3B8] max-w-2xl">
            {profile.primaryIntention}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={triggerLoadingRefresh}
            aria-label="Refresh overview"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh View</span>
          </Button>
          <Link to="/self-discovery">
            <Button variant="secondary" size="sm">
              <span>Explore Patterns</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* 4-Column Personal Growth Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="p-6">
          <p className="text-xs font-mono text-[#94A3B8]">Reflection Clarity</p>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl sm:text-[28px] font-semibold text-[#F1F5F9] tabular-nums">
              {avgClarity}
              <span className="text-sm text-[#64748B] font-normal">/10</span>
            </span>
            <span className="text-xs font-mono text-[#10B981]">Self-reported</span>
          </div>
          <p className="mt-2 text-xs text-[#64748B]">
            Average across {reflections.length} journal entries
          </p>
        </Card>

        <Card className="p-6">
          <p className="text-xs font-mono text-[#94A3B8]">Daily Practices</p>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl sm:text-[28px] font-semibold text-[#00D4FF] tabular-nums">
              {completedTodayCount}/{habits.length}
            </span>
            <span className="text-xs font-mono text-[#94A3B8]">Today</span>
          </div>
          <p className="mt-2 text-xs text-[#64748B]">
            Longest active streak: {longestStreak} days
          </p>
        </Card>

        <Card className="p-6">
          <p className="text-xs font-mono text-[#94A3B8]">Strongest Pillar</p>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="font-display text-lg sm:text-xl font-semibold text-[#F1F5F9] truncate">
              {topPillar?.pillar ?? 'Values Alignment'}
            </span>
            <span className="font-mono text-sm text-[#8B5CF6] tabular-nums shrink-0">
              {topPillar?.score ?? 85}%
            </span>
          </div>
          <p className="mt-2 text-xs text-[#64748B]">Based on self-discovery check-in</p>
        </Card>

        <Card className="p-6">
          <p className="text-xs font-mono text-[#94A3B8]">Current Check-In</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['Grounded', 'Focused', 'Stretching'].map((state) => (
              <button
                key={state}
                type="button"
                onClick={() => setDailyCheckInMood(state)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  dailyCheckInMood === state
                    ? 'bg-[#00D4FF]/15 text-[#A8E8FF] border border-[#00D4FF]/40'
                    : 'bg-[#0F121A] text-[#94A3B8] border border-[#232938] hover:text-[#F1F5F9]'
                }`}
              >
                {state}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#64748B]">Quick emotional anchor</p>
        </Card>
      </div>

      {/* Main 12-Column Analytical Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Growth Trajectory Chart */}
        <Card className="lg:col-span-8 p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                Personal Growth Trajectory
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Illustrative trends in emotional clarity and daily practice consistency
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0F121A] border border-[#232938] self-start sm:self-auto">
              {(['7D', '30D'] as const).map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setTrendRange(range)}
                  className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    trendRange === range
                      ? 'bg-[#1D2330] text-[#00D4FF]'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <GrowthTrajectoryChart data={MOCK_GROWTH_TRENDS[trendRange]} height={270} />

          <div className="mt-4 pt-4 border-t border-[#232938] flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#00D4FF]" />
                Emotional Clarity
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#8B5CF6]" />
                Habit Consistency
              </span>
            </div>
            <Link
              to="/insights"
              className="text-[#00D4FF] hover:text-[#A8E8FF] transition-colors font-medium inline-flex items-center gap-1"
            >
              Full Insights <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Card>

        {/* Today's Self-Mastery Rituals */}
        <Card className="lg:col-span-4 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                Today&apos;s Practices
              </h3>
              <Link
                to="/self-mastery"
                className="text-xs font-mono text-[#00D4FF] hover:text-[#A8E8FF]"
              >
                View all
              </Link>
            </div>

            <div className="space-y-2.5">
              {habits.slice(0, 5).map((habit) => (
                <button
                  key={habit.id}
                  type="button"
                  onClick={() => toggleHabitToday(habit.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all duration-150 flex items-start gap-3 cursor-pointer ${
                    habit.completedToday
                      ? 'bg-[#1D2330]/70 border-[#10B981]/30'
                      : 'bg-[#0F121A] border-[#232938] hover:border-[#00D4FF]/30'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {habit.completedToday ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#64748B]" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-medium truncate ${
                        habit.completedToday ? 'text-[#94A3B8] line-through' : 'text-[#F1F5F9]'
                      }`}
                    >
                      {habit.title}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5 truncate">
                      {habit.category} · {habit.streakDays}d streak
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#232938] flex items-center justify-between text-xs text-[#94A3B8]">
            <span>Weekly rhythm</span>
            <span className="font-mono text-[#F1F5F9] tabular-nums">
              {completedTodayCount} of {habits.length} completed
            </span>
          </div>
        </Card>
      </div>

      {/* Bottom Row: Recent Reflections & Recommended Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7 p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                Recent Reflections
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Structured observations and cognitive reframes
              </p>
            </div>
            <Link
              to="/reflections"
              className="text-xs font-mono text-[#00D4FF] hover:text-[#A8E8FF]"
            >
              Open Journal
            </Link>
          </div>

          <div className="divide-y divide-[#232938]">
            {reflections.slice(0, 3).map((entry) => (
              <div key={entry.id} className="py-4 first:pt-1 last:pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                  <span>
                    {entry.theme} · {entry.emotion}
                  </span>
                  <span className="font-mono tabular-nums text-[#64748B]">
                    {entry.date} · Clarity {entry.clarityScore}/10
                  </span>
                </div>
                <h4 className="mt-1.5 font-display text-base font-medium text-[#F1F5F9]">
                  {entry.title}
                </h4>
                <p className="mt-1 text-sm text-[#94A3B8] line-clamp-2">{entry.response}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-[#8B5CF6]">Guided Reading</span>
              <span className="text-xs font-mono text-[#64748B]">
                {guides[0]?.readTimeMinutes ?? 6} min read
              </span>
            </div>
            <h3 className="mt-2 font-display text-xl font-semibold text-[#F1F5F9] leading-snug">
              {guides[0]?.title}
            </h3>
            <p className="mt-2.5 text-sm text-[#94A3B8] leading-relaxed">
              {guides[0]?.subtitle}
            </p>

            <ul className="mt-4 space-y-2">
              {guides[0]?.keyTakeaways.slice(0, 2).map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#BBC9CF]">
                  <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-[#232938] flex flex-wrap items-center justify-between gap-3">
            <Link to="/guidance">
              <Button variant="secondary" size="sm">
                <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Browse Guidance Library</span>
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setViewMode('empty')}
              className="text-xs text-[#64748B] hover:text-[#94A3B8] transition-colors cursor-pointer"
            >
              Preview empty state
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

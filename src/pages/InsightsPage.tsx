import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { useSynapse } from '../context/SynapseContext';
import { MOCK_GROWTH_TRENDS, MOCK_WEEKLY_CADENCE } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { GrowthTrajectoryChart } from '../components/charts/GrowthTrajectoryChart';

export function InsightsPage() {
  const { viewMode, triggerLoadingRefresh, resetMockData, reflections, habits } = useSynapse();
  const [range, setRange] = useState<'7D' | '30D' | '90D'>('30D');

  const themeBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    reflections.forEach((r) => {
      counts[r.theme] = (counts[r.theme] ?? 0) + 1;
    });
    return Object.entries(counts).map(([theme, count]) => ({
      theme: theme.replace(' ', '\n'),
      shortTheme: theme.split(' ')[0],
      entries: count,
    }));
  }, [reflections]);

  if (viewMode === 'loading') {
    return <LoadingState label="Loading growth insights..." />;
  }

  if (viewMode === 'error') {
    return <ErrorState onRetry={triggerLoadingRefresh} onReset={resetMockData} />;
  }

  if (viewMode === 'empty' || reflections.length === 0) {
    return (
      <EmptyState
        title="Not enough entries to render growth trends"
        description="Log reflections and daily practices across a few days—or restore the illustrative sample dataset—to view trend visualizations."
        actionLabel="Restore Sample Dataset"
        onAction={resetMockData}
        icon={<TrendingUp className="w-6 h-6" />}
      />
    );
  }

  const trendData = MOCK_GROWTH_TRENDS[range];
  const latest = trendData[trendData.length - 1];
  const first = trendData[0];
  const clarityDelta = latest.emotionalClarity - first.emotionalClarity;
  const consistencyDelta = latest.habitConsistency - first.habitConsistency;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#00D4FF]">
            Growth Insights · Temporary Illustrative Mock Data
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]">
            Longitudinal Patterns &amp; Reflection Cadence
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            Observe how emotional clarity, reflective depth, and daily habit consistency evolve
            across your selected timeframe.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0F121A] border border-[#232938] self-start sm:self-auto">
          {(['7D', '30D', '90D'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                range === r
                  ? 'bg-[#1D2330] text-[#00D4FF]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Deltas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-6">
          <p className="text-xs font-mono text-[#94A3B8]">Emotional Clarity Shift ({range})</p>
          <p className="mt-3 font-mono text-2xl font-semibold text-[#00D4FF] tabular-nums">
            {clarityDelta >= 0 ? `+${clarityDelta}` : clarityDelta} pts
          </p>
          <p className="mt-1.5 text-xs text-[#64748B]">
            From {first.emotionalClarity} to {latest.emotionalClarity} (self-reported scale)
          </p>
        </Card>

        <Card className="p-6">
          <p className="text-xs font-mono text-[#94A3B8]">Habit Consistency Shift ({range})</p>
          <p className="mt-3 font-mono text-2xl font-semibold text-[#8B5CF6] tabular-nums">
            {consistencyDelta >= 0 ? `+${consistencyDelta}` : consistencyDelta} pts
          </p>
          <p className="mt-1.5 text-xs text-[#64748B]">
            Across {habits.length} active self-mastery practices
          </p>
        </Card>

        <Card className="p-6">
          <p className="text-xs font-mono text-[#94A3B8]">Total Reflection Time</p>
          <p className="mt-3 font-mono text-2xl font-semibold text-[#10B981] tabular-nums">
            {reflections.reduce((sum, r) => sum + r.durationMinutes, 0)} min
          </p>
          <p className="mt-1.5 text-xs text-[#64748B]">
            Across {reflections.length} documented entries
          </p>
        </Card>
      </div>

      {/* Multi-Series Trajectory */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
              Clarity, Consistency &amp; Reflective Depth
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Comparative progression over {range}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#94A3B8]">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#00D4FF]" />
              Emotional Clarity
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#8B5CF6]" />
              Habit Consistency
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#10B981]" />
              Reflective Depth
            </span>
          </div>
        </div>

        <GrowthTrajectoryChart data={trendData} height={310} showReflectiveDepth />
      </Card>

      {/* Secondary Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
            Reflection Minutes by Day
          </h3>
          <p className="text-xs text-[#94A3B8] mt-0.5 mb-4">
            Time invested in structured journaling this week
          </p>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={MOCK_WEEKLY_CADENCE}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#232938" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="#64748B"
                  tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#232938' }}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64748B"
                  tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{
                    backgroundColor: '#1D2330',
                    border: '1px solid #232938',
                    borderRadius: '10px',
                    color: '#F1F5F9',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="reflectionMinutes"
                  name="Minutes"
                  fill="#8B5CF6"
                  radius={[6, 6, 0, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
            Journal Entries by Theme
          </h3>
          <p className="text-xs text-[#94A3B8] mt-0.5 mb-4">
            Distribution of your documented reflection topics
          </p>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={themeBreakdown}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#232938" vertical={false} />
                <XAxis
                  dataKey="shortTheme"
                  stroke="#64748B"
                  tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'Inter' }}
                  axisLine={{ stroke: '#232938' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  stroke="#64748B"
                  tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{
                    backgroundColor: '#1D2330',
                    border: '1px solid #232938',
                    borderRadius: '10px',
                    color: '#F1F5F9',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="entries"
                  name="Entries"
                  fill="#10B981"
                  radius={[6, 6, 0, 0]}
                  barSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}

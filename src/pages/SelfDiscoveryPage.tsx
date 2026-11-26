import { useState } from 'react';
import { Compass, RotateCcw, Sparkles } from 'lucide-react';
import { useSynapse } from '../context/SynapseContext';
import { MOCK_MINDSET_NODES } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { DomainRadarChart } from '../components/charts/DomainRadarChart';
import { MindsetConnectionMap } from '../components/discovery/MindsetConnectionMap';

export function SelfDiscoveryPage() {
  const {
    viewMode,
    triggerLoadingRefresh,
    resetMockData,
    pillars,
    questions,
    updateQuestionValue,
    applyAssessmentToPillars,
    openNewReflectionWithPrompt,
  } = useSynapse();

  const [activeTab, setActiveTab] = useState<'pillars' | 'map'>('pillars');

  if (viewMode === 'loading') {
    return <LoadingState label="Loading self-discovery profile..." />;
  }

  if (viewMode === 'error') {
    return <ErrorState onRetry={triggerLoadingRefresh} onReset={resetMockData} />;
  }

  if (viewMode === 'empty') {
    return (
      <EmptyState
        title="No self-discovery check-in recorded yet"
        description="Complete a brief six-dimension self-reflection or restore the sample profile to explore your alignment radar and mindset connection map."
        actionLabel="Restore Sample Profile"
        onAction={resetMockData}
        icon={<Compass className="w-6 h-6" />}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#8B5CF6]">
            Self-Discovery · Illustrative Mock Assessment
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]">
            Personal Clarity &amp; Mindset Map
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            Reflect on six core dimensions of self-mastery and explore how your values,
            cognitive patterns, and daily practices reinforce one another.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0F121A] border border-[#232938] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('pillars')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'pillars'
                ? 'bg-[#1D2330] text-[#00D4FF]'
                : 'text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            Self-Assessment Radar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'map'
                ? 'bg-[#1D2330] text-[#00D4FF]'
                : 'text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            Mindset Connection Map
          </button>
        </div>
      </div>

      {activeTab === 'pillars' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Radar Visualization & Pillar Summaries */}
          <Card className="lg:col-span-6 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                  Six Pillars of Self-Mastery
                </h3>
                <span className="text-xs font-mono text-[#64748B]">0–100 self-rating</span>
              </div>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Comparing your current self-reflection against your earlier baseline
              </p>
            </div>

            <div className="my-2">
              <DomainRadarChart pillars={pillars} height={310} />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#232938] text-xs text-[#94A3B8]">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#00D4FF]" />
                  Current Profile
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#8B5CF6]" />
                  Earlier Baseline
                </span>
              </div>
              <button
                type="button"
                onClick={resetMockData}
                className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#F1F5F9] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </Card>

          {/* Interactive Self-Check Sliders */}
          <Card className="lg:col-span-6 p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                Interactive Check-In
              </h3>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Adjust each reflection slider to reflect how this week felt, then update your radar.
              </p>

              <div className="mt-5 space-y-5">
                {questions.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#00D4FF]">{q.pillar}</span>
                      <span className="text-xs font-mono text-[#F1F5F9] tabular-nums">
                        {q.value} / 10
                      </span>
                    </div>
                    <p className="text-sm text-[#E1E2EB]">{q.prompt}</p>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={q.value}
                      aria-label={q.pillar}
                      onChange={(e) => updateQuestionValue(q.id, Number(e.target.value))}
                      className="w-full accent-[#00D4FF] cursor-pointer"
                    />
                    <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                      <span>{q.scaleLow}</span>
                      <span>{q.scaleHigh}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#232938] flex flex-wrap items-center justify-between gap-3">
              <Button variant="primary" size="md" onClick={applyAssessmentToPillars}>
                <Sparkles className="w-4 h-4" />
                Update Alignment Profile
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() =>
                  openNewReflectionWithPrompt(
                    'Looking at my six self-discovery pillars today, which dimension deserves gentle attention this week?'
                  )
                }
              >
                Journal on Insights
              </Button>
            </div>
          </Card>
        </div>
      ) : (
        <Card className="p-6">
          <div className="mb-5">
            <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
              Interactive Mindset Connection Map
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Select any theme node to inspect how values, cognitive patterns, emotional anchors,
              and habits connect—and launch a guided reflection prompt.
            </p>
          </div>
          <MindsetConnectionMap nodes={MOCK_MINDSET_NODES} />
        </Card>
      )}

      {/* Pillar Interpretation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {pillars.map((item) => {
          const delta = item.score - item.baseline;
          return (
            <Card key={item.pillar} className="p-5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-base font-semibold text-[#F1F5F9]">
                  {item.pillar}
                </h4>
                <span className="font-mono text-sm text-[#00D4FF] tabular-nums">
                  {item.score}%
                </span>
              </div>
              <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{item.summary}</p>
              <div className="mt-4 h-1.5 w-full rounded-full bg-[#0F121A] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#00D4FF] transition-all duration-300"
                  style={{ width: `${item.score}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-mono text-[#64748B] tabular-nums">
                {delta >= 0 ? `+${delta}` : delta} pts vs earlier baseline ({item.baseline}%)
              </p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

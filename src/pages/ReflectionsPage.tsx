import { useMemo, useState } from 'react';
import { BookOpenText, Edit3, Plus, Search, Trash2 } from 'lucide-react';
import { useSynapse } from '../context/SynapseContext';
import { ReflectionEntry, ReflectionTheme } from '../types/synapse';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { ReflectionModal } from '../components/reflections/ReflectionModal';

const THEME_FILTERS: ('All' | ReflectionTheme)[] = [
  'All',
  'Cognitive Reframing',
  'Emotional Awareness',
  'Values & Purpose',
  'Boundaries',
  'Evening Synthesis',
];

export function ReflectionsPage() {
  const {
    viewMode,
    triggerLoadingRefresh,
    resetMockData,
    reflections,
    deleteReflection,
    openNewReflectionWithPrompt,
  } = useSynapse();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<'All' | ReflectionTheme>('All');
  const [editingEntry, setEditingEntry] = useState<ReflectionEntry | null>(null);

  const filteredReflections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reflections.filter((entry) => {
      const matchesTheme = selectedTheme === 'All' || entry.theme === selectedTheme;
      const matchesQuery =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.response.toLowerCase().includes(q) ||
        entry.emotion.toLowerCase().includes(q) ||
        (entry.reframe?.toLowerCase().includes(q) ?? false);
      return matchesTheme && matchesQuery;
    });
  }, [reflections, searchQuery, selectedTheme]);

  if (viewMode === 'loading') {
    return <LoadingState label="Loading guided reflections..." />;
  }

  if (viewMode === 'error') {
    return <ErrorState onRetry={triggerLoadingRefresh} onReset={resetMockData} />;
  }

  if (viewMode === 'empty' || reflections.length === 0) {
    return (
      <>
        <EmptyState
          title="No reflections recorded yet"
          description="Use guided prompts to capture emotional shifts, clarify boundaries, or reframe unhelpful assumptions."
          actionLabel="Log First Reflection"
          onAction={() => openNewReflectionWithPrompt()}
          secondaryLabel="Restore Sample Entries"
          onSecondaryAction={resetMockData}
          icon={<BookOpenText className="w-6 h-6" />}
        />
        <ReflectionModal editingEntry={editingEntry} onCloseEdit={() => setEditingEntry(null)} />
      </>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#00D4FF]">
            Guided Reflections · {reflections.length} local entries
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]">
            Structured Journal &amp; Reframing
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            Examine recurring thoughts, record emotional clarity, and practice grounded cognitive
            reframing.
          </p>
        </div>

        <Button variant="primary" onClick={() => openNewReflectionWithPrompt()}>
          <Plus className="w-4 h-4" />
          <span>New Reflection</span>
        </Button>
      </div>

      {/* Filter & Search Toolbar */}
      <Card className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, emotion, or reframe..."
            aria-label="Search reflections"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {THEME_FILTERS.map((theme) => (
            <button
              key={theme}
              type="button"
              onClick={() => setSelectedTheme(theme)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedTheme === theme
                  ? 'bg-[#1D2330] text-[#00D4FF] border border-[#00D4FF]/30'
                  : 'bg-[#0F121A] text-[#94A3B8] border border-[#232938] hover:text-[#F1F5F9]'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>
      </Card>

      {/* Reflection List or Empty Filter State */}
      {filteredReflections.length === 0 ? (
        <EmptyState
          title="No matching reflections found"
          description="Try clearing your search query or switching to another reflection theme."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchQuery('');
            setSelectedTheme('All');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredReflections.map((entry) => (
            <Card key={entry.id} className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                    <span className="text-[#00D4FF] font-mono">{entry.theme}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.emotion}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{entry.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Clarity {entry.clarityScore}/10
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#F1F5F9]">
                    {entry.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingEntry(entry)}
                    aria-label={`Edit ${entry.title}`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteReflection(entry.id)}
                    aria-label={`Delete ${entry.title}`}
                    className="hover:text-[#FFB4AB]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <p className="mt-3 text-xs font-mono text-[#64748B]">Prompt: {entry.prompt}</p>
              <p className="mt-2 text-sm text-[#E1E2EB] leading-relaxed">{entry.response}</p>

              {entry.reframe && (
                <div className="mt-4 pt-4 border-t border-[#232938]">
                  <p className="text-xs font-mono text-[#10B981]">Balanced Reframe</p>
                  <p className="mt-1 text-sm text-[#BBC9CF]">{entry.reframe}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <ReflectionModal editingEntry={editingEntry} onCloseEdit={() => setEditingEntry(null)} />
    </div>
  );
}

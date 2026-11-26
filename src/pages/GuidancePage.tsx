import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Check, Library, Search } from 'lucide-react';
import { useSynapse } from '../context/SynapseContext';
import { GuidanceArticle, GuideCategory } from '../types/synapse';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';

const GUIDE_CATEGORIES: ('All' | 'Saved' | GuideCategory)[] = [
  'All',
  'Saved',
  'Cognitive Clarity',
  'Emotional Mastery',
  'Relational Boundaries',
  'Habit Architecture',
  'Identity & Values',
];

export function GuidancePage() {
  const {
    viewMode,
    triggerLoadingRefresh,
    resetMockData,
    guides,
    toggleBookmarkGuide,
    openNewReflectionWithPrompt,
  } = useSynapse();

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Saved' | GuideCategory>('All');
  const [activeGuide, setActiveGuide] = useState<GuidanceArticle | null>(null);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guides.filter((guide) => {
      const matchesCat =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Saved'
          ? guide.bookmarked
          : guide.category === selectedCategory;

      const matchesQuery =
        !q ||
        guide.title.toLowerCase().includes(q) ||
        guide.subtitle.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q);

      return matchesCat && matchesQuery;
    });
  }, [guides, searchQuery, selectedCategory]);

  if (viewMode === 'loading') {
    return <LoadingState label="Loading guidance library..." />;
  }

  if (viewMode === 'error') {
    return <ErrorState onRetry={triggerLoadingRefresh} onReset={resetMockData} />;
  }

  if (viewMode === 'empty') {
    return (
      <EmptyState
        title="Guidance library is currently empty"
        description="Restore the curated psychology and self-mastery reading collection to explore practical frameworks."
        actionLabel="Restore Guidance Library"
        onAction={resetMockData}
        icon={<Library className="w-6 h-6" />}
      />
    );
  }

  const currentModalGuide = activeGuide
    ? guides.find((g) => g.id === activeGuide.id) ?? activeGuide
    : null;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-mono text-[#00D4FF]">
          Guidance Library · Practical Psychology Frameworks
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]">
          Self-Mastery &amp; Perspective Guides
        </h2>
        <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
          Focused reading and actionable reflection prompts for emotional regulation, boundaries,
          and everyday cognitive clarity.
        </p>
      </div>

      {/* Search & Filter */}
      <Card className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              const val = e.target.value;
              setSearchQuery(val);
              if (val) {
                setSearchParams({ q: val });
              } else {
                setSearchParams({});
              }
            }}
            placeholder="Search guides by topic or keyword..."
            aria-label="Search guidance articles"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {GUIDE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1D2330] text-[#00D4FF] border border-[#00D4FF]/30'
                  : 'bg-[#0F121A] text-[#94A3B8] border border-[#232938] hover:text-[#F1F5F9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Card>

      {filteredGuides.length === 0 ? (
        <EmptyState
          title="No guides match your filters"
          description="Clear the search input or switch back to All to browse every self-discovery guide."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchQuery('');
            setSearchParams({});
            setSelectedCategory('All');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredGuides.map((guide) => (
            <Card
              key={guide.id}
              interactive
              onClick={() => setActiveGuide(guide)}
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
                  <span className="font-mono text-[#8B5CF6]">{guide.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[#64748B] tabular-nums">
                      {guide.readTimeMinutes} min
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmarkGuide(guide.id);
                      }}
                      aria-label={guide.bookmarked ? 'Remove bookmark' : 'Bookmark guide'}
                      className={`p-1 rounded-md transition-colors cursor-pointer ${
                        guide.bookmarked
                          ? 'text-[#00D4FF]'
                          : 'text-[#64748B] hover:text-[#F1F5F9]'
                      }`}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={guide.bookmarked ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold text-[#F1F5F9] leading-snug">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{guide.subtitle}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#232938] flex items-center justify-between text-xs">
                <span className="text-[#00D4FF] font-medium">Read framework</span>
                <span className="font-mono text-[#64748B]">
                  {guide.keyTakeaways.length} key points
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Article Reader Modal */}
      <Modal
        open={Boolean(currentModalGuide)}
        onClose={() => setActiveGuide(null)}
        title={currentModalGuide?.title ?? ''}
        subtitle={
          currentModalGuide
            ? `${currentModalGuide.category} · ${currentModalGuide.readTimeMinutes} min read`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {currentModalGuide && (
          <div className="space-y-6">
            <p className="text-sm text-[#BBC9CF] leading-relaxed">{currentModalGuide.subtitle}</p>

            <div className="p-4 rounded-xl bg-[#0F121A] border border-[#232938]">
              <p className="text-xs font-mono text-[#00D4FF] mb-2.5">Key Takeaways</p>
              <ul className="space-y-2">
                {currentModalGuide.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#E1E2EB]">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              {currentModalGuide.sections.map((section, idx) => (
                <div key={idx}>
                  <h4 className="font-display text-base font-semibold text-[#F1F5F9]">
                    {section.heading}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#BBC9CF] leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#151922] border border-[#8B5CF6]/30">
              <p className="text-xs font-mono text-[#8B5CF6]">Practice Prompt</p>
              <p className="mt-1.5 text-sm text-[#F1F5F9] leading-relaxed">
                {currentModalGuide.practicePrompt}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#232938]">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => toggleBookmarkGuide(currentModalGuide.id)}
              >
                <Bookmark
                  className="w-4 h-4 text-[#00D4FF]"
                  fill={currentModalGuide.bookmarked ? 'currentColor' : 'none'}
                />
                <span>{currentModalGuide.bookmarked ? 'Bookmarked' : 'Save Guide'}</span>
              </Button>

              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const prompt = currentModalGuide.practicePrompt;
                  setActiveGuide(null);
                  openNewReflectionWithPrompt(prompt);
                }}
              >
                Reflect on This Prompt
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

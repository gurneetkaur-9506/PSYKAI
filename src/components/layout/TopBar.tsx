import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { useSynapse } from '../../context/SynapseContext';

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Overview',
  '/self-discovery': 'Self-Discovery',
  '/reflections': 'Guided Reflections',
  '/self-mastery': 'Self-Mastery',
  '/guidance': 'Guidance Library',
  '/insights': 'Growth Insights',
  '/settings': 'Preferences',
};

export function TopBar({ onOpenMobileMenu }: TopBarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { openNewReflectionWithPrompt } = useSynapse();
  const [quickQuery, setQuickQuery] = useState('');

  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Workspace';

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    if (!trimmed) return;
    navigate(`/guidance?q=${encodeURIComponent(trimmed)}`);
    setQuickQuery('');
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#0B0E14]/90 backdrop-blur-md border-b border-[#232938] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#151922] border border-[#232938] cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="text-[#64748B] font-mono hidden sm:inline whitespace-nowrap">
            SYNAPSE
          </span>
          <span className="text-[#64748B] hidden sm:inline" aria-hidden="true">
            /
          </span>
          <h1 className="font-display text-base sm:text-lg font-semibold text-[#F1F5F9] truncate">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <form onSubmit={handleQuickSearch} className="hidden md:flex items-center relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 pointer-events-none" />
          <input
            type="search"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search psychology guides"
            className="w-52 lg:w-64 h-9 pl-9 pr-3 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] transition-colors"
          />
        </form>

        <Button
          variant="primary"
          size="sm"
          onClick={() => openNewReflectionWithPrompt()}
          className="h-9"
        >
          <Plus className="w-4 h-4" />
          <span>New Reflection</span>
        </Button>
      </div>
    </header>
  );
}

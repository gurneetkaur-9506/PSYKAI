import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  BookOpenText,
  Sparkles,
  Library,
  TrendingUp,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useSynapse } from '../../context/SynapseContext';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const CORE_NAV = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/self-discovery', label: 'Self-Discovery', icon: Compass },
  { to: '/reflections', label: 'Guided Reflections', icon: BookOpenText },
  { to: '/self-mastery', label: 'Self-Mastery', icon: Sparkles },
];

const GROWTH_NAV = [
  { to: '/guidance', label: 'Guidance Library', icon: Library },
  { to: '/insights', label: 'Growth Insights', icon: TrendingUp },
  { to: '/settings', label: 'Preferences', icon: SlidersHorizontal },
];

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const { profile } = useSynapse();

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${
      isActive
        ? 'bg-[#1D2330] text-[#F1F5F9] border border-[#00D4FF]/30 shadow-[0_0_20px_rgba(0,212,255,0.08)]'
        : 'text-[#94A3B8] border border-transparent hover:text-[#F1F5F9] hover:bg-white/[0.04]'
    }`;

  const content = (
    <div className="flex flex-col h-full bg-[#0F121A] border-r border-[#232938] w-[264px]">
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-5 border-b border-[#232938]">
        <NavLink
          to="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-[#151922] border border-[#00D4FF]/30 flex items-center justify-center shrink-0">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="6" cy="12" r="2.5" stroke="#00D4FF" strokeWidth="1.8" />
              <circle cx="17" cy="6.5" r="2.5" stroke="#8B5CF6" strokeWidth="1.8" />
              <circle cx="17" cy="17.5" r="2.5" stroke="#10B981" strokeWidth="1.8" />
              <path
                d="M8.3 10.9L14.7 7.6M8.3 13.1L14.7 16.4"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#F1F5F9]">
            SYNAPSE
          </span>
        </NavLink>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/[0.05] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-5 space-y-6 overflow-y-auto" aria-label="Primary Navigation">
        <div>
          <p className="px-3.5 mb-2 text-[11px] font-mono text-[#64748B] tracking-wider uppercase">
            Workspace
          </p>
          <div className="space-y-1">
            {CORE_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onCloseMobile}
                  className={navLinkClass}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-3.5 mb-2 text-[11px] font-mono text-[#64748B] tracking-wider uppercase">
            Growth &amp; Settings
          </p>
          <div className="space-y-1">
            {GROWTH_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onCloseMobile}
                  className={navLinkClass}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bottom Profile & Mock Data Notice */}
      <div className="p-4 border-t border-[#232938]">
        <NavLink
          to="/settings"
          onClick={onCloseMobile}
          className="flex items-center gap-3 p-2.5 rounded-xl bg-[#151922] border border-[#232938] hover:border-[#00D4FF]/30 transition-colors"
        >
          <div className="w-9 h-9 rounded-full bg-[#1D2330] border border-[#00D4FF]/30 flex items-center justify-center font-display text-xs font-semibold text-[#A8E8FF] shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#F1F5F9] truncate">{profile.name}</p>
            <p className="text-[11px] font-mono text-[#64748B] truncate">
              Mock data · Local preview
            </p>
          </div>
        </NavLink>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0">{content}</aside>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0B0E14]/80 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full">{content}</div>
        </div>
      )}
    </>
  );
}

import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { useSynapse } from '../context/SynapseContext';
import { DataViewMode, UserProfile } from '../types/synapse';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function SettingsPage() {
  const {
    profile,
    updateProfile,
    viewMode,
    setViewMode,
    triggerLoadingRefresh,
    resetMockData,
  } = useSynapse();

  const [name, setName] = useState(profile.name);
  const [intention, setIntention] = useState(profile.primaryIntention);
  const [focusWindow, setFocusWindow] = useState<UserProfile['focusWindow']>(profile.focusWindow);
  const [reminderTime, setReminderTime] = useState(profile.dailyReminderTime);
  const [weeklyGoal, setWeeklyGoal] = useState(profile.weeklyReflectionGoal);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || profile.name,
      primaryIntention: intention.trim() || profile.primaryIntention,
      focusWindow,
      dailyReminderTime: reminderTime,
      weeklyReflectionGoal: weeklyGoal,
    });
  };

  const stateModes: { mode: DataViewMode; label: string; description: string }[] = [
    {
      mode: 'ready',
      label: 'Populated Mock Data',
      description: 'Default workspace displaying illustrative personal growth entries.',
    },
    {
      mode: 'loading',
      label: 'Loading Skeletons',
      description: 'Preview skeleton placeholders across dashboard, journal, and charts.',
    },
    {
      mode: 'empty',
      label: 'Empty State',
      description: 'Preview first-time empty states with primary onboarding actions.',
    },
    {
      mode: 'error',
      label: 'Error State',
      description: 'Preview recoverable error state with retry and reset actions.',
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <p className="text-xs font-mono text-[#00D4FF]">
          Preferences · Local Prototype Configuration
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]">
          Personal Intentions &amp; Workspace States
        </h2>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Customize your personal growth intention and preview loading, empty, or error states.
          Changes remain in local session state without a backend connection.
        </p>
      </div>

      {/* Personal Profile & Intentions Form */}
      <Card className="p-6">
        <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
          Personal Growth Profile
        </h3>
        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pref-name" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
                Display Name
              </label>
              <input
                id="pref-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-10 px-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
              />
            </div>

            <div>
              <label htmlFor="pref-window" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
                Preferred Reflection Window
              </label>
              <select
                id="pref-window"
                value={focusWindow}
                onChange={(e) => setFocusWindow(e.target.value as UserProfile['focusWindow'])}
                className="w-full h-10 px-3 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
              >
                <option value="Morning">Morning</option>
                <option value="Midday">Midday</option>
                <option value="Evening">Evening</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="pref-intention" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
              Guiding Intention
            </label>
            <textarea
              id="pref-intention"
              rows={2}
              value={intention}
              onChange={(e) => setIntention(e.target.value)}
              className="w-full p-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pref-time" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
                Daily Check-In Time
              </label>
              <input
                id="pref-time"
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-full h-10 px-3.5 rounded-lg bg-[#0F121A] border border-[#232938] text-sm font-mono text-[#F1F5F9] focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]"
              />
            </div>

            <div>
              <label htmlFor="pref-goal" className="block text-xs font-mono text-[#94A3B8] mb-1.5">
                Weekly Reflection Goal ({weeklyGoal} entries)
              </label>
              <input
                id="pref-goal"
                type="range"
                min={1}
                max={7}
                value={weeklyGoal}
                onChange={(e) => setWeeklyGoal(Number(e.target.value))}
                className="w-full h-10 accent-[#00D4FF] cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#232938] flex justify-end">
            <Button type="submit" variant="primary">
              <Save className="w-4 h-4" />
              <span>Save Preferences</span>
            </Button>
          </div>
        </form>
      </Card>

      {/* UI Data State Simulator */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
              Mock Data &amp; UI State Preview
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Switch the global workspace state to inspect loading, empty, and error views across
              all pages.
            </p>
          </div>

          <Button variant="secondary" size="sm" onClick={resetMockData}>
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restore Mock Data</span>
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stateModes.map((item) => {
            const active = viewMode === item.mode;
            return (
              <button
                key={item.mode}
                type="button"
                onClick={() => {
                  if (item.mode === 'loading') {
                    triggerLoadingRefresh();
                  } else {
                    setViewMode(item.mode);
                  }
                }}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1D2330] border-[#00D4FF] text-[#F1F5F9]'
                    : 'bg-[#0F121A] border-[#232938] text-[#94A3B8] hover:border-[#00D4FF]/40 hover:text-[#F1F5F9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[#F1F5F9]">
                    {item.label}
                  </span>
                  {active && (
                    <span className="text-[11px] font-mono text-[#00D4FF]">Active</span>
                  )}
                </div>
                <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

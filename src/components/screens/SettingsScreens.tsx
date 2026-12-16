"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocalData } from "@/components/state/LocalDataProvider";
import { Notice, ScreenFrame, ScreenHeading, ScreenSection } from "@/components/screens/ScreenPrimitives";

function PreferenceToggle({
  checked,
  description,
  label,
  onChange,
}: {
  checked: boolean;
  description: string;
  label: string;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-start justify-between gap-6 border-b border-outline-variant py-4 last:border-b-0">
      <span className="flex flex-col gap-1">
        <span className="text-label-lg text-on-surface">{label}</span>
        <span className="text-body-sm text-on-surface-variant">{description}</span>
      </span>
      <input
        checked={checked}
        className="mt-1 h-5 w-5 accent-[#8B1015]"
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
    </label>
  );
}

export function AccountSettingsScreen() {
  const { data, updateSettings } = useLocalData();
  const [notice, setNotice] = useState("");

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10 lg:py-section-lg">
        <ScreenHeading
          eyebrow="Your account"
          title="Account settings"
          description="Manage local preferences. Account, appearance themes, and notification delivery are not connected to a service."
        />
        <ScreenSection title="Account details">
          <div className="flex flex-wrap gap-3">
            <Link className="border border-outline px-4 py-3 text-body-sm text-on-surface hover:border-highlight-red" href="/profile">
              Edit local profile
            </Link>
            <Link className="border border-outline px-4 py-3 text-body-sm text-on-surface hover:border-highlight-red" href="/settings/recommendations">
              Recommendation preferences
            </Link>
            <Link className="border border-outline px-4 py-3 text-body-sm text-on-surface hover:border-highlight-red" href="/settings/privacy">
              Privacy &amp; security
            </Link>
          </div>
        </ScreenSection>
        <ScreenSection title="Notification preferences">
          <div className="border border-outline bg-surface-container-low px-5">
            <PreferenceToggle
              checked={data.settings.emailUpdates}
              description="Preference only; no messages will be sent in this frontend preview."
              label="Email updates"
              onChange={(emailUpdates) => {
                updateSettings({ ...data.settings, emailUpdates });
                setNotice("Email preference updated locally in this preview.");
              }}
            />
            <PreferenceToggle
              checked={data.settings.weeklyDigest}
              description="A saved preference for a future digest service."
              label="Weekly editorial digest"
              onChange={(weeklyDigest) => {
                updateSettings({ ...data.settings, weeklyDigest });
                setNotice("Digest preference updated locally in this preview.");
              }}
            />
          </div>
        </ScreenSection>
        <ScreenSection title="Appearance and support">
          <div className="flex flex-col gap-3 border border-outline bg-surface-container-low p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-label-lg text-on-surface">Editorial Noir</p>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                The dark appearance is fixed for this design preview.
              </p>
            </div>
            <Link
              className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface sm:self-auto"
              href="/assistant"
            >
              Help &amp; support
            </Link>
          </div>
        </ScreenSection>
        {notice ? <Notice tone="success">{notice}</Notice> : null}
        <p className="text-body-sm text-on-surface-variant">
          Appearance follows PSYKAI’s Editorial Noir design in this preview.
        </p>
      </div>
    </ScreenFrame>
  );
}

export function RecommendationSettingsScreen() {
  const { data, updatePreferences, setInterests, setFormats } = useLocalData();
  const [notice, setNotice] = useState("");

  function reset() {
    if (!window.confirm("Reset local recommendation preferences?")) return;
    updatePreferences({
      includeResearch: true,
      includeFiction: true,
      includeLongForm: true,
    });
    setInterests([]);
    setFormats([]);
    setNotice("Recommendation preferences were reset locally in this preview.");
  }

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10 lg:py-section-lg">
        <ScreenHeading
          eyebrow="Your discovery"
          title="Shape your recommendations"
          description="These controls affect the local sample recommendations. They do not train or call an AI model."
        />
        <div className="border border-outline bg-surface-container-low px-5">
          <PreferenceToggle
            checked={data.preferences.includeResearch}
            description="Include research papers in sample recommendations."
            label="Research and evidence"
            onChange={(includeResearch) =>
              updatePreferences({ ...data.preferences, includeResearch })
            }
          />
          <PreferenceToggle
            checked={data.preferences.includeFiction}
            description="Include psychologically themed films, series, and anime."
            label="Psychological fiction"
            onChange={(includeFiction) =>
              updatePreferences({ ...data.preferences, includeFiction })
            }
          />
          <PreferenceToggle
            checked={data.preferences.includeLongForm}
            description="Include books and longer-form content."
            label="Long-form resources"
            onChange={(includeLongForm) =>
              updatePreferences({ ...data.preferences, includeLongForm })
            }
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border border-outline bg-surface-container-low p-5">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Reset recommendations?
            </h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Clears selected interests and formats in this browser.
            </p>
          </div>
          <button
            className="border border-outline px-4 py-3 text-label-lg text-on-surface hover:border-highlight-red"
            onClick={reset}
            type="button"
          >
            Reset preferences
          </button>
        </div>
        {notice ? <Notice tone="success">{notice}</Notice> : null}
      </div>
    </ScreenFrame>
  );
}

export function PrivacySecurityScreen() {
  const { data, updateSettings, clearPersonalData } = useLocalData();
  const [notice, setNotice] = useState("");

  function downloadLocalData() {
    try {
      const file = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "psykai-local-data.json";
      link.click();
      URL.revokeObjectURL(url);
      setNotice("A copy of this browser’s PSYKAI data was downloaded.");
    } catch (error) {
      console.error("Unable to export PSYKAI local data.", error);
      setNotice("Local data could not be exported in this browser.");
    }
  }

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10 lg:py-section-lg">
        <ScreenHeading
          eyebrow="Your data"
          title="Privacy & security"
          description="PSYKAI does not use a backend in this preview. Personal data shown here is stored locally in this browser."
        />
        <ScreenSection title="Privacy preferences">
          <div className="border border-outline bg-surface-container-low px-5">
            <PreferenceToggle
              checked={data.settings.saveHistory}
              description="A saved preference for future history controls; this preview does not record browsing history."
              label="History preference"
              onChange={(saveHistory) =>
                updateSettings({ ...data.settings, saveHistory })
              }
            />
            <PreferenceToggle
              checked={data.settings.personaliseRecommendations}
              description="Use browser-saved interests to select sample recommendations."
              label="Personalise recommendations"
              onChange={(personaliseRecommendations) =>
                updateSettings({
                  ...data.settings,
                  personaliseRecommendations,
                })
              }
            />
          </div>
        </ScreenSection>
        <ScreenSection title="Data management">
          <div className="flex flex-wrap gap-3">
            <button
              className="border border-outline px-4 py-3 text-label-lg text-on-surface hover:border-highlight-red"
              onClick={downloadLocalData}
              type="button"
            >
              Export local data
            </button>
            <button
              className="border border-primary px-4 py-3 text-label-lg text-highlight-red hover:bg-surface-container"
              onClick={() => {
                if (window.confirm("Clear bookmarks, profile, interests, formats, and collections saved in this browser?")) {
                  clearPersonalData();
                  setNotice("PSYKAI local data was cleared from this browser.");
                }
              }}
              type="button"
            >
              Clear local data
            </button>
          </div>
        </ScreenSection>
        <section
          className="flex flex-col gap-4 border border-outline bg-surface-container-low p-5"
          id="terms"
        >
          <h2 className="font-headline text-headline-sm text-on-surface">
            Account deletion and terms
          </h2>
          <p className="text-body-sm text-on-surface-variant">
            There is no account service or remote data to delete in this preview.
            Clearing local data only affects this browser. Terms and legal
            documents will be added before public launch.
          </p>
          <Link className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red" href="/settings">
            Account settings
          </Link>
        </section>
        {notice ? <Notice tone="success">{notice}</Notice> : null}
      </div>
    </ScreenFrame>
  );
}

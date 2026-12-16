"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export interface SearchSuggestion {
  label: string;
  query: string;
}

interface SearchBarProps {
  variant: "hero" | "discovery";
  suggestions: SearchSuggestion[];
}

const searchCopy = {
  hero: {
    label: "Search books, research, films and podcasts",
    placeholder: "Search books, research, films and podcasts",
    buttonLabel: "Submit search",
  },
  discovery: {
    label: "Ask a question about human behaviour",
    placeholder:
      "Ask a question — e.g. Why do people obey authority without questioning it?",
    buttonLabel: "Discover matching resources",
  },
};

export function SearchBar({ variant, suggestions }: SearchBarProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const copy = searchCopy[variant];
  const inputId = `${variant}-discovery-search`;
  const errorId = `${inputId}-error`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setError("Enter a topic or question to continue.");
      inputRef.current?.focus();
      return;
    }

    setError("");
    const params = new URLSearchParams({ q: trimmedQuery });
    router.push(`/explore?${params.toString()}`);
  }

  function chooseSuggestion(suggestion: SearchSuggestion) {
    setQuery(suggestion.query);
    setError("");
    inputRef.current?.focus();
  }

  const suggestionsClassName =
    variant === "hero"
      ? "justify-start gap-x-6"
      : "justify-center gap-x-6 pt-1";

  return (
    <div
      className={
        variant === "hero"
          ? "mt-2 flex w-full max-w-lg flex-col gap-5"
          : "flex w-full max-w-2xl flex-col items-center gap-5"
      }
    >
      <form
        aria-describedby={error ? errorId : undefined}
        aria-label={copy.label}
        className={`flex w-full items-stretch border transition-colors duration-state-change focus-within:border-highlight-red ${
          variant === "hero"
            ? "border-outline bg-surface-container-low"
            : "border-outline bg-surface"
        }`}
        onSubmit={handleSubmit}
        role="search"
      >
        <label className="sr-only" htmlFor={inputId}>
          {copy.label}
        </label>
        <span className="flex items-center pl-4 text-on-surface-variant">
          <Icon
            className="h-5 w-5"
            name={variant === "hero" ? "search" : "psychology"}
          />
        </span>
        <input
          ref={inputRef}
          autoComplete="off"
          className="min-w-0 flex-1 border-0 bg-transparent px-3.5 py-3.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
          id={inputId}
          onChange={(event) => {
            setQuery(event.target.value);
            if (error) setError("");
          }}
          placeholder={copy.placeholder}
          type="search"
          value={query}
        />
        <Button
          aria-label={copy.buttonLabel}
          className="h-auto shrink-0 rounded-none px-5"
          size="default"
          type="submit"
          variant="primary"
        >
          <Icon className="h-5 w-5" name="arrow-forward" />
        </Button>
      </form>

      {error ? (
        <p className="w-full text-left text-body-sm text-highlight-red" id={errorId} role="alert">
          {error}
        </p>
      ) : null}

      <ul
        aria-label={
          variant === "hero"
            ? "Suggested psychology topics"
            : "Suggested discovery questions"
        }
        className={`flex w-full flex-wrap items-center ${suggestionsClassName}`}
      >
        {suggestions.map((suggestion) => (
          <li key={suggestion.label}>
            <button
              className="border-b border-outline pb-0.5 text-left text-body-sm text-on-surface-variant transition-colors duration-state-change hover:border-highlight-red hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
              onClick={() => chooseSuggestion(suggestion)}
              type="button"
            >
              {suggestion.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

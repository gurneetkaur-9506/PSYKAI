"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import {
  Notice,
  ScreenFrame,
  ScreenHeading,
  ScreenSection,
} from "@/components/screens/ScreenPrimitives";
import { resources } from "@/data/resources";
import type { Resource } from "@/types/resource";

const promptSuggestions = [
  "How does social influence shape decision-making?",
  "What can psychology tell us about unreliable narrators?",
  "Find research about conformity and authority.",
  "Compare books and films about identity.",
];

export function AssistantWelcomeScreen({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [notice, setNotice] = useState("");

  useEffect(() => setQuery(initialQuery), [initialQuery]);

  function submitPrompt(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) {
      setNotice("Enter a question, or choose a prompt to begin.");
      return;
    }
    setNotice(
      "Your prompt is ready, but no AI request was sent. Search the local sample catalogue instead.",
    );
  }

  return (
    <ScreenFrame>
      <div className="mx-auto flex min-h-[72vh] max-w-4xl flex-col items-center justify-center gap-8 px-6 py-16 text-center">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-5 bg-highlight-red" />
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            PSYKAI · Discovery interface preview
          </span>
          <span aria-hidden="true" className="h-px w-5 bg-highlight-red" />
        </div>
        <h1 className="max-w-3xl text-balance font-display text-display-lg-mobile text-on-surface sm:text-display-xl">
          What’s on your mind?
        </h1>
        <p className="max-w-xl text-body-lg text-on-surface-variant">
          Ask a question about human behaviour. The assistant interface is ready
          for a future model connection; it does not generate answers yet.
        </p>
        <form
          className="flex w-full max-w-3xl flex-col gap-3 border border-outline bg-surface-container-low p-3 sm:flex-row"
          onSubmit={submitPrompt}
        >
          <label className="sr-only" htmlFor="assistant-prompt">
            Ask PSYKAI a question
          </label>
          <textarea
            className="min-h-24 flex-1 resize-y border-0 bg-transparent p-3 text-body-md text-on-surface outline-none placeholder:text-on-surface-variant focus:ring-0"
            id="assistant-prompt"
            onChange={(event) => {
              setQuery(event.target.value);
              setNotice("");
            }}
            placeholder="Ask a question about psychology, behaviour, or a resource…"
            value={query}
          />
          <Button className="self-end" type="submit">
            <span className="mr-2">Prepare prompt</span>
            <Icon className="h-4 w-4" name="arrow-forward" />
          </Button>
        </form>
        {notice ? <div className="w-full max-w-3xl"><Notice>{notice}</Notice></div> : null}
        <div className="flex max-w-3xl flex-wrap justify-center gap-3">
          {promptSuggestions.map((suggestion) => (
            <button
              className="border border-outline px-4 py-3 text-left text-body-sm text-on-surface-variant transition-colors hover:border-highlight-red hover:text-on-surface"
              key={suggestion}
              onClick={() => {
                setQuery(suggestion);
                setNotice("");
              }}
              type="button"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-5">
          <Link className="border-b border-outline pb-1 text-label-lg text-on-surface hover:border-highlight-red" href={`/explore?q=${encodeURIComponent(query || "psychology")}`}>
            Search sample resources
          </Link>
          <Link className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface" href="/assistant/conversation">
            View illustrative conversation
          </Link>
        </div>
      </div>
    </ScreenFrame>
  );
}

export function AssistantConversationScreen() {
  const recommendations = resources.filter((resource) =>
    ["influence", "gone-girl", "behavioral-study-of-obedience", "hidden-brain"].includes(
      resource.id,
    ),
  );

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10 lg:py-section-lg">
        <ScreenHeading
          eyebrow="Conversation interface · Static design sample"
          title="Understanding emotional manipulation"
          description="Illustrative example content from the local sample archive. This is not a response generated by an AI model."
          action={
            <Link
              className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red"
              href="/assistant"
            >
              New question
            </Link>
          }
        />
        <div className="border-l border-highlight-red bg-surface-container-low p-5 sm:p-7">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            Example prompt
          </span>
          <p className="mt-3 font-title text-headline-md text-on-surface">
            “I want to understand emotional manipulation. Recommend books,
            movies, research papers and podcasts that explain it.”
          </p>
        </div>
        <Notice tone="warning">
          Static preview only. Conversation, recommendations, and follow-up
          questions are not generated from user input.
        </Notice>
        <ScreenSection eyebrow="A · Concept explanation" title="Influence and context">
          <p className="max-w-3xl text-body-lg leading-relaxed text-on-surface-variant">
            Influence is part of ordinary social life. A careful analysis
            distinguishes mutual persuasion from coercive or deceptive
            behaviour by examining intent, context, power, and the other
            person’s ability to make an informed choice.
          </p>
        </ScreenSection>
        <ScreenSection eyebrow="B · Key psychological concepts" title="Questions worth asking">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Social proof", "Authority", "Reciprocity", "Framing", "Consent", "Situational pressure"].map((item) => (
              <div className="border border-outline bg-surface-container-low p-4 text-body-md text-on-surface" key={item}>
                {item}
              </div>
            ))}
          </div>
        </ScreenSection>
        <ScreenSection eyebrow="C–F · Sample resources" title="Across formats">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </ScreenSection>
        <ScreenSection eyebrow="Follow-up inquiries" title="Continue with the archive">
          <div className="flex flex-wrap gap-3">
            {promptSuggestions.slice(0, 3).map((prompt) => (
              <Link
                className="border border-outline px-4 py-3 text-body-sm text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
                href={`/explore?q=${encodeURIComponent(prompt)}`}
                key={prompt}
              >
                {prompt}
              </Link>
            ))}
          </div>
        </ScreenSection>
      </div>
    </ScreenFrame>
  );
}

export function AssistantComparisonScreen({
  leftId = "influence",
  rightId = "behavioral-study-of-obedience",
}: {
  leftId?: string;
  rightId?: string;
}) {
  const leftResource = resources.find((resource) => resource.id === leftId) ?? resources[0];
  const rightResource =
    resources.find((resource) => resource.id === rightId && resource.id !== leftResource.id) ??
    resources.find((resource) => resource.id !== leftResource.id) ??
    resources[1];

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-10 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          eyebrow="Structured comparison · Sample metadata"
          title={`Compare ${leftResource.title} and ${rightResource.title}`}
          description="A side-by-side view of catalogue metadata and editorially supplied concepts. No AI comparison has been generated."
          action={
            <Link className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red" href="/assistant">
              Ask a question
            </Link>
          }
        />
        <Notice>
          This comparison uses sample catalogue fields only; interpretation is
          not generated by an AI model.
        </Notice>
        <form
          action="/assistant/compare"
          className="grid gap-4 border border-outline bg-surface-container-low p-5 md:grid-cols-[1fr_1fr_auto] md:items-end"
          method="get"
        >
          <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor="compare-left">
            First resource
            <select
              className="h-12 border border-outline bg-surface px-3 text-body-md"
              defaultValue={leftResource.id}
              id="compare-left"
              name="left"
            >
              {resources.map((resource) => (
                <option key={resource.id} value={resource.id}>{resource.title}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor="compare-right">
            Second resource
            <select
              className="h-12 border border-outline bg-surface px-3 text-body-md"
              defaultValue={rightResource.id}
              id="compare-right"
              name="right"
            >
              {resources.map((resource) => (
                <option key={resource.id} value={resource.id}>{resource.title}</option>
              ))}
            </select>
          </label>
          <Button type="submit">Compare sample data</Button>
        </form>
        <div className="grid gap-5 md:grid-cols-2">
          {[leftResource, rightResource].map((resource) => (
            <article className="flex flex-col gap-5 border border-outline bg-surface-container-low p-5 sm:p-7" key={resource.id}>
              <div>
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {resource.type}
                </span>
                <h2 className="mt-2 font-title text-headline-lg text-on-surface">
                  {resource.title}
                </h2>
                <p className="mt-2 text-body-sm text-on-surface-variant">
                  {resource.creator}
                  {resource.publicationYear ? ` · ${resource.publicationYear}` : ""}
                </p>
              </div>
              <p className="text-body-md leading-relaxed text-on-surface-variant">
                {resource.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {(resource.psychologicalConcepts ?? resource.tags).map((concept) => (
                  <span className="border border-outline px-3 py-1.5 text-body-sm text-on-surface" key={concept}>
                    {concept}
                  </span>
                ))}
              </div>
              <Link className="self-start border-b border-outline pb-1 text-label-lg text-on-surface hover:border-highlight-red" href={`/resources/${resource.slug}`}>
                Open resource details
              </Link>
            </article>
          ))}
        </div>
        <div className="overflow-x-auto border border-outline">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-surface-container">
              <tr>
                <th className="p-4 font-label text-label-sm uppercase text-on-surface-variant">Catalogue field</th>
                <th className="p-4 font-label text-label-sm uppercase text-on-surface-variant">{leftResource.title}</th>
                <th className="p-4 font-label text-label-sm uppercase text-on-surface-variant">{rightResource.title}</th>
              </tr>
            </thead>
            <tbody>
              <ComparisonRow label="Medium" left={leftResource.type} right={rightResource.type} />
              <ComparisonRow label="Creator" left={leftResource.creator} right={rightResource.creator} />
              <ComparisonRow label="Topics" left={leftResource.topics.join(", ")} right={rightResource.topics.join(", ")} />
            </tbody>
          </table>
        </div>
      </div>
    </ScreenFrame>
  );
}

function ComparisonRow({
  label,
  left,
  right,
}: {
  label: string;
  left: string;
  right: string;
}) {
  return (
    <tr className="border-t border-outline">
      <th className="p-4 font-label text-label-sm uppercase text-on-surface-variant">{label}</th>
      <td className="p-4 text-body-sm text-on-surface">{left}</td>
      <td className="p-4 text-body-sm text-on-surface">{right}</td>
    </tr>
  );
}

export function ContextualAssistantPanel({ resource }: { resource: Resource }) {
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      query.trim()
        ? "No AI request was sent. Contextual answers are not connected in this preview."
        : "Enter a question about this resource.",
    );
  }

  return (
    <aside className="flex flex-col gap-5 border border-outline bg-surface-container-low p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center border border-outline text-highlight-red">
          <Icon className="h-5 w-5" name="psychology" />
        </span>
        <div>
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            Contextual assistant
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Ask about {resource.title}
          </h2>
        </div>
      </div>
      <p className="text-body-sm text-on-surface-variant">
        This panel is a frontend preview. It does not generate or send questions
        to an AI service.
      </p>
      <div className="border-l border-highlight-red py-1 pl-4">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          Sample context
        </span>
        <p className="mt-2 text-body-sm text-on-surface">
          {resource.psychologicalConcepts?.slice(0, 3).join(" · ") ??
            resource.type}
        </p>
      </div>
      <form className="flex flex-col gap-3" onSubmit={submit}>
        <label className="sr-only" htmlFor="contextual-question">
          Ask about this resource
        </label>
        <textarea
          className="min-h-24 border border-outline bg-surface px-3 py-3 text-body-sm text-on-surface outline-none focus:border-highlight-red"
          id="contextual-question"
          onChange={(event) => {
            setQuery(event.target.value);
            setNotice("");
          }}
          placeholder="Ask about a concept in this resource…"
          value={query}
        />
        <Button type="submit">Prepare question</Button>
      </form>
      {notice ? <Notice>{notice}</Notice> : null}
      <Link
        className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
        href="/assistant"
      >
        Open discovery interface
      </Link>
    </aside>
  );
}

export function ContextualAssistantScreen({
  resource,
}: {
  resource: Resource;
}) {
  return (
    <ScreenFrame>
      <div className="mx-auto grid max-w-editorial gap-8 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-page-margin lg:py-section-lg">
        <section className="flex flex-col gap-6">
          <ScreenHeading
            eyebrow="Contextual side panel · Interface preview"
            title={resource.title}
            description={resource.description}
          />
          <div className="flex flex-col gap-4 border border-outline bg-surface-container-low p-5">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Psychological overview
            </span>
            <p className="text-body-md leading-relaxed text-on-surface-variant">
              {resource.psychologicalAnalysis ??
                "Editorial analysis will be added to this resource record."}
            </p>
            <div className="flex flex-wrap gap-2">
              {resource.psychologicalConcepts?.map((concept) => (
                <span
                  className="border border-outline px-3 py-1.5 text-body-sm text-on-surface"
                  key={concept}
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
          <Link
            className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
            href={`/resources/${resource.slug}`}
          >
            Return to resource details
          </Link>
        </section>
        <ContextualAssistantPanel resource={resource} />
      </div>
    </ScreenFrame>
  );
}

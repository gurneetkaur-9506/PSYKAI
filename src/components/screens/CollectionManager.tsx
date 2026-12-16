"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useLocalData } from "@/components/state/LocalDataProvider";
import { Button } from "@/components/ui/Button";
import { Field, Notice } from "@/components/screens/ScreenPrimitives";

export function CollectionManager() {
  const { data, createCollection, deleteCollection } = useLocalData();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    createCollection(trimmedName, description);
    setName("");
    setDescription("");
    setMessage(
      "Collection added locally. Persistence depends on browser storage availability.",
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <form
        className="grid gap-4 border border-outline bg-surface-container-low p-5 md:grid-cols-[1fr_1.2fr_auto] md:items-end"
        onSubmit={handleCreate}
      >
        <Field
          id="collection-name"
          label="Collection name"
          onChange={setName}
          required
          value={name}
        />
        <Field
          id="collection-description"
          label="Description"
          onChange={setDescription}
          value={description}
        />
        <Button type="submit">Create collection</Button>
      </form>

      {message ? <Notice tone="success">{message}</Notice> : null}

      {data.collections.length ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.collections.map((collection) => (
            <li
              className="flex min-h-52 flex-col justify-between border border-outline bg-surface-container-low p-5"
              key={collection.id}
            >
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  Personal collection · {collection.resourceIds.length} saved
                </span>
                <Link
                  className="font-title text-headline-md text-on-surface hover:text-highlight-red"
                  href={`/library/collections/${collection.id}`}
                >
                  {collection.name}
                </Link>
                {collection.description ? (
                  <p className="text-body-sm text-on-surface-variant">
                    {collection.description}
                  </p>
                ) : null}
              </div>
              <button
                className="mt-5 self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
                onClick={() => {
                  if (window.confirm(`Delete “${collection.name}” from this browser?`)) {
                    deleteCollection(collection.id);
                  }
                }}
                type="button"
              >
                Delete collection
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body-sm text-on-surface-variant">
          Your personal collections are stored only in this browser.
        </p>
      )}
    </div>
  );
}

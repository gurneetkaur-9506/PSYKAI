"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LocalDataProvider, useLocalData } from "@/components/state/LocalDataProvider";

function ShellContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthScreen =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password" ||
    pathname === "/verify-email";
  const { storageError, clearPersonalData } = useLocalData();

  return (
    <>
      {!isAuthScreen ? <Navbar /> : null}
      {storageError ? (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b border-primary bg-surface-container-low px-6 py-3 text-body-sm text-on-surface"
          role="status"
        >
          <span>{storageError}</span>
          <button
            className="border-b border-outline pb-0.5 text-label-lg hover:border-highlight-red"
            onClick={() => {
              if (window.confirm("Clear PSYKAI data saved in this browser?")) {
                clearPersonalData();
              }
            }}
            type="button"
          >
            Clear local data
          </button>
        </div>
      ) : null}
      {children}
      {!isAuthScreen ? <Footer /> : null}
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <LocalDataProvider>
      <ShellContent>{children}</ShellContent>
    </LocalDataProvider>
  );
}

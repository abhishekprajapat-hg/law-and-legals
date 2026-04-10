"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { LoadingState } from "@/components/ui/LoadingState";
import { CaseTable } from "@/features/cases/CaseTable";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { caseApi, extractApiError } from "@/lib/api";
import type { CaseRecord } from "@/types";

export default function ClientCasesPage() {
  const { user, isLoading, hasAccess } = useProtectedRoute(["client"]);
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const loadCases = async () => {
      try {
        const response = await caseApi.list();
        setCases(response.cases);
      } catch (loadError) {
        setError(extractApiError(loadError));
      } finally {
        setPageLoading(false);
      }
    };

    if (user) {
      void loadCases();
    }
  }, [user]);

  if (isLoading || !hasAccess || pageLoading) {
    return <LoadingState label="Loading your cases..." />;
  }

  return (
    <AppShell subtitle="Review submitted matters and open the relevant conversation thread." title="My Cases">
      {error ? <p className="mb-4 text-sm text-zinc-400">{error}</p> : null}
      <CaseTable
        cases={cases}
        emptyDescription="Submit your first legal matter to start working with the advocate team."
        emptyTitle="No cases submitted yet"
        primaryAction={{ href: "/submit-case", label: "Submit a case" }}
      />
    </AppShell>
  );
}

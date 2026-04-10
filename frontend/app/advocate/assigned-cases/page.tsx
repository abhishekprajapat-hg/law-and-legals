"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { LoadingState } from "@/components/ui/LoadingState";
import { CaseTable } from "@/features/cases/CaseTable";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { advocateApi, caseApi, extractApiError } from "@/lib/api";
import type { CaseRecord, CaseStatus } from "@/types";

export default function AdvocateAssignedCasesPage() {
  const { user, isLoading, hasAccess } = useProtectedRoute(["advocate"]);
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pageLoading, setPageLoading] = useState(true);

  const loadCases = async () => {
    try {
      const response = await advocateApi.assignedCases();
      setCases(response.cases);
    } catch (loadError) {
      setError(extractApiError(loadError));
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      void loadCases();
    }
  }, [user]);

  const updateStatus = async (caseId: string, status: CaseStatus) => {
    await caseApi.updateStatus(caseId, status);
    await loadCases();
  };

  if (isLoading || !hasAccess || pageLoading) {
    return <LoadingState label="Loading assigned matters..." />;
  }

  return (
    <AppShell
      subtitle="Update the legal status of your matters and jump straight into the related chat."
      title="Assigned Cases"
    >
      {error ? <p className="mb-4 text-sm text-zinc-400">{error}</p> : null}
      <CaseTable
        cases={cases}
        emptyDescription="New assignments will appear here when the firm routes matching matters to you."
        emptyTitle="No assigned cases yet"
        onStatusChange={updateStatus}
        showStatusControl
      />
    </AppShell>
  );
}

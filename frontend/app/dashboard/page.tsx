"use client";

import type { Route } from "next";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { LoadingState } from "@/components/ui/LoadingState";
import { DashboardOverview } from "@/features/dashboard/DashboardOverview";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { caseApi, extractApiError } from "@/lib/api";
import type { DashboardSummaryResponse } from "@/types";

export default function ClientDashboardPage() {
  const router = useRouter();
  const { user, isLoading, hasAccess } = useProtectedRoute();
  const [data, setData] = useState<DashboardSummaryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    if (user.role !== "client") {
      router.replace(
        (user.role === "advocate" ? "/advocate/dashboard" : "/admin/dashboard") as Route
      );
      return;
    }

    const loadData = async () => {
      try {
        const response = await caseApi.summary();
        setData(response);
      } catch (loadError) {
        setError(extractApiError(loadError));
      }
    };

    void loadData();
  }, [router, user]);

  if (isLoading || !hasAccess || !user) {
    return <LoadingState />;
  }

  return (
    <AppShell
      subtitle="Track every legal matter submitted through your client portal."
      title="Client Dashboard"
    >
      {data ? (
        <DashboardOverview
          data={data}
          description="Your portal summary reflects every submitted case, current status, and the most recent case activity."
          heading={`Good to see you, ${user.name}`}
        />
      ) : (
        <p className="text-sm text-zinc-400">{error || "Loading dashboard..."}</p>
      )}
    </AppShell>
  );
}

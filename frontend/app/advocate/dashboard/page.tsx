"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LoadingState } from "@/components/ui/LoadingState";
import { DashboardOverview } from "@/features/dashboard/DashboardOverview";
import { useAuth } from "@/hooks/useAuth";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { advocateApi, extractApiError } from "@/lib/api";
import type { DashboardSummaryResponse } from "@/types";

export default function AdvocateDashboardPage() {
  const { user, isLoading, hasAccess } = useProtectedRoute(["advocate"]);
  const auth = useAuth();
  const [data, setData] = useState<DashboardSummaryResponse | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);
  const [isToggling, setIsToggling] = useState(false);

  useEffect(() => {
    if (!user) {
      return;
    }

    const loadDashboard = async () => {
      try {
        const response = await advocateApi.dashboard();
        setData(response);
      } catch (loadError) {
        setPageError(extractApiError(loadError));
      }
    };

    void loadDashboard();
  }, [user]);

  const toggleAvailability = async () => {
    if (!auth.user) {
      return;
    }

    setIsToggling(true);
    setPageError(null);

    try {
      const response = await advocateApi.updateAvailability(!auth.user.availability);
      if (auth.token) {
        auth.setSession(auth.token, response.user);
      }
    } catch (toggleError) {
      setPageError(extractApiError(toggleError));
    } finally {
      setIsToggling(false);
    }
  };

  if (isLoading || !hasAccess || !user) {
    return <LoadingState label="Loading advocate dashboard..." />;
  }

  return (
    <AppShell
      subtitle="Monitor your workload, update availability, and continue assigned matters."
      title="Advocate Dashboard"
    >
      <div className="space-y-6">
        <Card className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Availability Control</p>
            <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
              You are currently {auth.user?.availability ? "available" : "unavailable"} for new matters
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Changing availability affects whether you are included in category-matched round-robin assignment.
            </p>
          </div>
          <Button
            disabled={isToggling}
            onClick={toggleAvailability}
            variant={auth.user?.availability ? "outline" : "primary"}
          >
            {isToggling
              ? "Updating..."
              : auth.user?.availability
                ? "Mark unavailable"
                : "Mark available"}
          </Button>
        </Card>
        {pageError ? <p className="text-sm text-zinc-400">{pageError}</p> : null}
        {data ? (
          <DashboardOverview
            data={data}
            description="Your dashboard highlights every matter currently routed to you and the latest activity across your assigned queue."
            heading={`Focused work for ${user.name}`}
          />
        ) : (
          <p className="text-sm text-zinc-400">Loading dashboard...</p>
        )}
      </div>
    </AppShell>
  );
}

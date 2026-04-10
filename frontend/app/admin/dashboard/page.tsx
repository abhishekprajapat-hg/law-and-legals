"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { LoadingState } from "@/components/ui/LoadingState";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { adminApi, extractApiError } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import type { AdminAnalyticsResponse } from "@/types";

export default function AdminDashboardPage() {
  const { isLoading, hasAccess } = useProtectedRoute(["admin"]);
  const [data, setData] = useState<AdminAnalyticsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await adminApi.dashboard();
        setData(response);
      } catch (loadError) {
        setError(extractApiError(loadError));
      }
    };

    void loadDashboard();
  }, []);

  if (isLoading || !hasAccess) {
    return <LoadingState label="Loading admin analytics..." />;
  }

  return (
    <AppShell
      subtitle="Firm-wide visibility into intake, advocate capacity, and case progression."
      title="Admin Dashboard"
    >
      {error ? <p className="mb-5 text-sm text-zinc-400">{error}</p> : null}
      {data ? (
        <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-6">
            {[
              ["Total Cases", data.caseCounts.total],
              ["New", data.caseCounts.new],
              ["Assigned", data.caseCounts.assigned],
              ["In Progress", data.caseCounts.in_progress],
              ["Closed", data.caseCounts.closed],
              ["Available Advocates", data.advocateStats.available]
            ].map(([label, value]) => (
              <Card key={label} className="bg-black/30">
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">{label}</p>
                <p className="mt-5 text-3xl font-semibold text-white sm:text-4xl">{value}</p>
              </Card>
            ))}
          </div>
          <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <Card>
              <p className="text-xl font-semibold text-white">Category demand</p>
              <div className="mt-6 space-y-4">
                {data.categoryBreakdown.map((item) => (
                  <div key={item._id} className="rounded-3xl border border-border bg-black/30 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-medium text-white">{item._id}</p>
                      <p className="text-sm text-zinc-400">{item.count} matters</p>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-zinc-900">
                      <div
                        className="h-2 rounded-full bg-white"
                        style={{
                          width: `${Math.max(12, (item.count / Math.max(data.caseCounts.total, 1)) * 100)}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <p className="text-xl font-semibold text-white">Recent leads</p>
              <div className="mt-6 space-y-4">
                {data.recentLeads.map((lead) => (
                  <div key={lead._id} className="rounded-3xl border border-border bg-black/30 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <p className="text-lg font-semibold text-white">{lead.category}</p>
                      <Badge status={lead.status} />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">{lead.description}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.24em] text-zinc-500">
                      Submitted {formatDate(lead.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <p className="text-sm text-zinc-400">Loading analytics...</p>
      )}
    </AppShell>
  );
}

"use client";

import { AppShell } from "@/components/layout/AppShell";
import { LoadingState } from "@/components/ui/LoadingState";
import { LeadManager } from "@/features/admin/LeadManager";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";

export default function AdminLeadsPage() {
  const { isLoading, hasAccess } = useProtectedRoute(["admin"]);

  if (isLoading || !hasAccess) {
    return <LoadingState label="Loading lead management..." />;
  }

  return (
    <AppShell
      subtitle="Inspect status progression and manually rebalance assignments when needed."
      title="Manage Leads"
    >
      <LeadManager />
    </AppShell>
  );
}

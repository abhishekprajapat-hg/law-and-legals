"use client";

import { AppShell } from "@/components/layout/AppShell";
import { LoadingState } from "@/components/ui/LoadingState";
import { AdvocateManager } from "@/features/admin/AdvocateManager";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";

export default function AdminAdvocatesPage() {
  const { isLoading, hasAccess } = useProtectedRoute(["admin"]);

  if (isLoading || !hasAccess) {
    return <LoadingState label="Loading advocate operations..." />;
  }

  return (
    <AppShell
      subtitle="Add advocates, assign categories, and control assignment readiness."
      title="Manage Advocates"
    >
      <AdvocateManager />
    </AppShell>
  );
}

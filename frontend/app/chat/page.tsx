"use client";

import { Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { LoadingState } from "@/components/ui/LoadingState";
import { ChatWorkspace } from "@/features/chat/ChatWorkspace";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";

export default function ChatPage() {
  const { user, isLoading, hasAccess } = useProtectedRoute(["client", "advocate", "admin"]);

  if (isLoading || !hasAccess || !user) {
    return <LoadingState label="Loading chat workspace..." />;
  }

  return (
    <AppShell subtitle="Realtime case conversations tied directly to each legal matter." title="Case Chat">
      <Suspense fallback={<LoadingState label="Loading conversations..." />}>
        <ChatWorkspace />
      </Suspense>
    </AppShell>
  );
}

import { Suspense } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import { LoginForm } from "@/features/auth/LoginForm";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading admin access..." />}>
      <LoginForm portalRole="admin" />
    </Suspense>
  );
}

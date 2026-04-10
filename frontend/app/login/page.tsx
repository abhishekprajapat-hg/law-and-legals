import { Suspense } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import { LoginForm } from "@/features/auth/LoginForm";

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading secure access..." />}>
      <LoginForm portalRole="client" />
    </Suspense>
  );
}

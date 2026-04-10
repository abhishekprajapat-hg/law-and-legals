import { Suspense } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import { LoginForm } from "@/features/auth/LoginForm";

export default function AdvocateLoginPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading advocate access..." />}>
      <LoginForm portalRole="advocate" />
    </Suspense>
  );
}

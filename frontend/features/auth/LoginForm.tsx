"use client";

import Link from "next/link";
import type { Route } from "next";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFrame } from "@/features/auth/AuthFrame";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { DEFAULT_ROUTE_BY_ROLE, LOGIN_ROUTE_BY_ROLE } from "@/lib/constants";
import { useAuth } from "@/hooks/useAuth";
import type { Role } from "@/types";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required")
});

type LoginValues = z.infer<typeof loginSchema>;

interface LoginFormProps {
  portalRole?: Role;
}

const portalCopy: Record<Role, { eyebrow: string; title: string; description: string }> = {
  client: {
    eyebrow: "Secure Access",
    title: "Welcome back",
    description: "Sign in to review matters, manage advocate assignments, and continue active conversations."
  },
  advocate: {
    eyebrow: "Advocate Access",
    title: "Advocate portal login",
    description: "Sign in to review assigned matters, update case status, and manage your availability."
  },
  admin: {
    eyebrow: "Admin Access",
    title: "Administrator login",
    description: "Sign in to manage advocates, review incoming leads, and monitor firm-wide activity."
  }
};

export const LoginForm = ({ portalRole = "client" }: LoginFormProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const auth = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema)
  });

  const portal = useMemo(() => portalCopy[portalRole], [portalRole]);

  useEffect(() => {
    if (!auth.user) {
      return;
    }

    router.replace(DEFAULT_ROUTE_BY_ROLE[auth.user.role] as Route);
  }, [auth.user, router]);

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    setIsSubmitting(true);

    try {
      const user = await auth.login(values, portalRole);
      const nextPath = searchParams.get("next");
      const destination =
        nextPath && nextPath.startsWith("/")
          ? (nextPath as Route)
          : DEFAULT_ROUTE_BY_ROLE[user.role];
      router.push(destination as Route);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to sign in");
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <AuthFrame
      alternateHref={portalRole === "client" ? "/signup" : LOGIN_ROUTE_BY_ROLE.client}
      alternateLabel={portalRole === "client" ? "Create an account" : "Client login"}
      alternateText={portalRole === "client" ? "Need client access?" : "Looking for the client portal?"}
      description={portal.description}
      eyebrow={portal.eyebrow}
      title={portal.title}
    >
      <form className="space-y-5" onSubmit={onSubmit}>
        <Input
          autoComplete="email"
          error={errors.email?.message}
          label="Email address"
          placeholder="name@firm.com"
          {...register("email")}
        />
        <Input
          autoComplete="current-password"
          error={errors.password?.message}
          label="Password"
          placeholder="Enter your password"
          type="password"
          {...register("password")}
        />
        {error ? <p className="text-sm text-zinc-400">{error}</p> : null}
        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
        <div className="rounded-2xl border border-border bg-black/40 p-4 text-sm text-zinc-500">
          <p className="font-medium text-zinc-300">First-time walkthrough</p>
          {portalRole === "client" ? (
            <>
              <p className="mt-2">
                Use the public case submission and signup flow if you are entering as a client.
              </p>
              <Link
                className="mt-3 inline-block text-white underline decoration-zinc-700 underline-offset-4"
                href="/submit-case"
              >
                Go to public case submission
              </Link>
            </>
          ) : portalRole === "admin" ? (
            <>
              <p className="mt-2">
                Administrators should sign in only from this page. Seeded credentials come from the backend environment.
              </p>
              <Link
                className="mt-3 inline-block text-white underline decoration-zinc-700 underline-offset-4"
                href="/advocate/login"
              >
                Open advocate login
              </Link>
            </>
          ) : (
            <>
              <p className="mt-2">
                Advocates should use this dedicated portal to access assigned cases and update availability.
              </p>
              <Link
                className="mt-3 inline-block text-white underline decoration-zinc-700 underline-offset-4"
                href="/admin/login"
              >
                Open admin login
              </Link>
            </>
          )}
        </div>
      </form>
    </AuthFrame>
  );
};

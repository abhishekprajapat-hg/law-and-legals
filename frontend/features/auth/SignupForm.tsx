"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFrame } from "@/features/auth/AuthFrame";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";

const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Please confirm your password")
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
  });

type SignupValues = z.infer<typeof signupSchema>;

export const SignupForm = () => {
  const router = useRouter();
  const { signup } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema)
  });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    setIsSubmitting(true);

    try {
      await signup({
        name: values.name,
        email: values.email,
        password: values.password
      });
      router.push("/submit-case" as Route);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to create account");
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <AuthFrame
      alternateHref="/login"
      alternateLabel="Sign in"
      alternateText="Already have an account?"
      description="Create a secure client portal account to submit legal matters, track progress, and message your advocate."
      eyebrow="Client Onboarding"
      title="Open your portal"
    >
      <form className="space-y-5" onSubmit={onSubmit}>
        <Input error={errors.name?.message} label="Full name" placeholder="Aarav Mehta" {...register("name")} />
        <Input
          autoComplete="email"
          error={errors.email?.message}
          label="Email address"
          placeholder="client@example.com"
          {...register("email")}
        />
        <Input
          autoComplete="new-password"
          error={errors.password?.message}
          label="Password"
          placeholder="Choose a secure password"
          type="password"
          {...register("password")}
        />
        <Input
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          label="Confirm password"
          placeholder="Re-enter your password"
          type="password"
          {...register("confirmPassword")}
        />
        {error ? <p className="text-sm text-zinc-400">{error}</p> : null}
        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthFrame>
  );
};

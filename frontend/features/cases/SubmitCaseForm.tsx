"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { useAuth } from "@/hooks/useAuth";
import { caseApi, extractApiError } from "@/lib/api";
import { PRACTICE_CATEGORIES } from "@/lib/constants";

const guestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  category: z.string().min(1, "Select a case category"),
  description: z.string().min(20, "Please provide at least 20 characters")
});

const authenticatedSchema = guestSchema.omit({
  name: true,
  email: true,
  password: true
});

type GuestValues = z.infer<typeof guestSchema>;
type AuthenticatedValues = z.infer<typeof authenticatedSchema>;

export const SubmitCaseForm = () => {
  const router = useRouter();
  const auth = useAuth();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isAuthenticated = Boolean(auth.user);
  const schema = isAuthenticated ? authenticatedSchema : guestSchema;
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<GuestValues | AuthenticatedValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatusMessage(null);
    setIsSubmitting(true);

    try {
      if (!isAuthenticated) {
        const guestValues = values as GuestValues;
        await auth.signup({
          name: guestValues.name,
          email: guestValues.email,
          password: guestValues.password
        });
      }

      const caseValues = values as GuestValues;
      const response = await caseApi.create({
        category: caseValues.category,
        description: caseValues.description
      });

      setStatusMessage(response.message);
      router.push("/cases" as Route);
    } catch (error) {
      setStatusMessage(extractApiError(error));
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="p-5 sm:p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Case Intake</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Submit a new legal matter</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
          Provide a clear description of the matter and CounselFlow will route it to the next
          available advocate for the selected practice category.
        </p>
        <form className="mt-10 grid gap-5" onSubmit={onSubmit}>
          {!isAuthenticated ? (
            <>
              <Input error={(errors as Record<string, { message?: string }>).name?.message} label="Full name" placeholder="Priya Sharma" {...register("name" as never)} />
              <Input error={(errors as Record<string, { message?: string }>).email?.message} label="Email address" placeholder="client@example.com" {...register("email" as never)} />
              <Input error={(errors as Record<string, { message?: string }>).password?.message} label="Create password" placeholder="Minimum 8 characters" type="password" {...register("password" as never)} />
            </>
          ) : (
            <div className="rounded-2xl border border-border bg-black/40 px-4 py-4 text-sm text-zinc-400">
              Signed in as <span className="font-semibold text-white">{auth.user?.name}</span>. This
              case will be linked to your client portal automatically.
            </div>
          )}
          <Select error={(errors as Record<string, { message?: string }>).category?.message} label="Practice category" {...register("category" as never)} defaultValue="">
            <option disabled value="">
              Select category
            </option>
            {PRACTICE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
          <Textarea
            error={(errors as Record<string, { message?: string }>).description?.message}
            label="Case description"
            placeholder="Describe the matter, key dates, parties involved, and the legal support you need."
            {...register("description" as never)}
          />
          {statusMessage ? <p className="text-sm text-zinc-400">{statusMessage}</p> : null}
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Submitting matter..." : "Submit case"}
          </Button>
        </form>
      </Card>
      <div className="space-y-5">
        <Card>
          <p className="text-lg font-semibold text-white">What happens next</p>
          <div className="mt-5 space-y-4 text-sm text-zinc-400">
            <p>1. Your matter is stored securely with a status of New or Assigned.</p>
            <p>2. The system checks category-matched advocates who are marked available.</p>
            <p>3. Round-robin routing selects the next advocate in sequence.</p>
            <p>4. You can monitor updates and continue the conversation from your portal.</p>
          </div>
        </Card>
        <Card>
          <p className="text-lg font-semibold text-white">Recommended description details</p>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-zinc-400">
            <li>Brief issue summary and legal goal</li>
            <li>Relevant dates, notices, or deadlines</li>
            <li>Names of other involved parties</li>
            <li>Documents already available with you</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

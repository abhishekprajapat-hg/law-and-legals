"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { Table } from "@/components/ui/Table";
import { adminApi, extractApiError } from "@/lib/api";
import { PRACTICE_CATEGORIES } from "@/lib/constants";
import { cn, formatDate } from "@/lib/utils";
import type { User } from "@/types";

type AdvocateFormState = {
  name: string;
  email: string;
  password: string;
  categories: string[];
  availability: "true" | "false";
};

const emptyForm: AdvocateFormState = {
  name: "",
  email: "",
  password: "",
  categories: [],
  availability: "true"
};

interface DomainPickerProps {
  selected: string[];
  onToggle: (category: string) => void;
  helperText: string;
}

const DomainPicker = ({ selected, onToggle, helperText }: DomainPickerProps) => (
  <div className="grid gap-3">
    <div>
      <p className="text-sm font-medium text-zinc-100">Advocate domains</p>
      <p className="mt-2 text-xs text-zinc-500">{helperText}</p>
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      {PRACTICE_CATEGORIES.map((category) => {
        const active = selected.includes(category);

        return (
          <button
            key={category}
            className={cn(
              "rounded-2xl border px-4 py-3 text-left text-sm transition",
              active
                ? "border-white bg-white text-black"
                : "border-border bg-surface text-zinc-200 hover:border-white/30 hover:bg-surfaceMuted"
            )}
            onClick={() => onToggle(category)}
            type="button"
          >
            <span className="block font-medium">{category}</span>
            <span className={cn("mt-2 block text-xs", active ? "text-black/70" : "text-zinc-500")}>
              {active ? "Selected for assignment" : "Click to assign this domain"}
            </span>
          </button>
        );
      })}
    </div>
  </div>
);

export const AdvocateManager = () => {
  const [advocates, setAdvocates] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<User | null>(null);
  const [form, setForm] = useState<AdvocateFormState>(emptyForm);

  const loadAdvocates = async () => {
    setIsLoading(true);
    try {
      const response = await adminApi.advocates();
      setAdvocates(response.advocates);
    } catch (loadError) {
      setError(extractApiError(loadError));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadAdvocates();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditTarget(null);
  };

  const openCreate = () => {
    resetForm();
    setCreateOpen(true);
  };

  const openEdit = (advocate: User) => {
    setEditTarget(advocate);
    setForm({
      name: advocate.name,
      email: advocate.email,
      password: "",
      categories: advocate.categories,
      availability: advocate.availability ? "true" : "false"
    });
  };

  const closeModals = () => {
    resetForm();
    setCreateOpen(false);
  };

  const toggleCategory = (category: string) => {
    setForm((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category]
    }));
  };

  const onCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatusMessage(null);

    try {
      const response = await adminApi.createAdvocate({
        name: form.name,
        email: form.email,
        password: form.password,
        categories: form.categories,
        availability: form.availability === "true"
      });

      setStatusMessage(response.message);
      closeModals();
      await loadAdvocates();
    } catch (submitError) {
      setError(extractApiError(submitError));
    }
  };

  const onEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!editTarget) {
      return;
    }

    setError(null);
    setStatusMessage(null);

    try {
      const response = await adminApi.updateAdvocate(editTarget.id, {
        name: form.name,
        categories: form.categories,
        availability: form.availability === "true"
      });

      setStatusMessage(response.message);
      closeModals();
      await loadAdvocates();
    } catch (submitError) {
      setError(extractApiError(submitError));
    }
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Advocate Operations</p>
          <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">Manage advocate coverage</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">
            Add advocates, define practice categories, and control live availability for round-robin
            assignment.
          </p>
        </div>
        <Button onClick={openCreate}>Add advocate</Button>
      </Card>
      {error ? <p className="text-sm text-zinc-400">{error}</p> : null}
      {statusMessage ? <p className="text-sm text-zinc-400">{statusMessage}</p> : null}
      {isLoading ? (
        <Card>
          <p className="text-sm text-zinc-400">Loading advocates...</p>
        </Card>
      ) : (
        <>
          <div className="space-y-4 md:hidden">
            {advocates.map((advocate) => (
              <article className="rounded-3xl border border-border bg-surface p-4" key={advocate.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-white">{advocate.name}</p>
                    <p className="mt-1 text-sm text-zinc-500">{advocate.email}</p>
                  </div>
                  <Badge availability={advocate.availability} />
                </div>
                <p className="mt-3 text-sm text-zinc-300">
                  {advocate.categories.length
                    ? advocate.categories.join(", ")
                    : "No categories assigned"}
                </p>
                <p className="mt-3 text-xs text-zinc-500">Created {formatDate(advocate.createdAt)}</p>
                <Button className="mt-4 w-full justify-center" variant="outline" onClick={() => openEdit(advocate)}>
                  Edit
                </Button>
              </article>
            ))}
          </div>

          <div className="hidden md:block">
            <Table
              caption="Advocates table"
              headers={["Advocate", "Categories", "Availability", "Created", "Actions"]}
            >
              {advocates.map((advocate) => (
                <tr key={advocate.id}>
                  <td className="px-5 py-5">
                    <p className="font-semibold text-white">{advocate.name}</p>
                    <p className="mt-1 text-sm text-zinc-500">{advocate.email}</p>
                  </td>
                  <td className="px-5 py-5 text-zinc-300">
                    {advocate.categories.length ? advocate.categories.join(", ") : "No categories assigned"}
                  </td>
                  <td className="px-5 py-5">
                    <Badge availability={advocate.availability} />
                  </td>
                  <td className="px-5 py-5 text-zinc-400">{formatDate(advocate.createdAt)}</td>
                  <td className="px-5 py-5">
                    <Button variant="outline" onClick={() => openEdit(advocate)}>
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </Table>
          </div>
        </>
      )}
      <Modal
        description="Create a new advocate profile and make it immediately available for assignment."
        isOpen={createOpen}
        onClose={closeModals}
        title="Add advocate"
      >
        <form className="grid gap-4" onSubmit={onCreate}>
          <Input
            label="Full name"
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            value={form.name}
          />
          <Input
            label="Email address"
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            value={form.email}
          />
          <Input
            label="Password"
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            type="password"
            value={form.password}
          />
          <DomainPicker
            helperText="Choose one or more legal domains for this advocate."
            onToggle={toggleCategory}
            selected={form.categories}
          />
          <Select
            label="Availability"
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                availability: event.target.value as AdvocateFormState["availability"]
              }))
            }
            value={form.availability}
          >
            <option value="true">Available</option>
            <option value="false">Unavailable</option>
          </Select>
          <div className="flex flex-col-reverse justify-end gap-3 pt-2 sm:flex-row">
            <Button onClick={closeModals} type="button" variant="ghost">
              Cancel
            </Button>
            <Button type="submit">Create advocate</Button>
          </div>
        </form>
      </Modal>
      <Modal
        description="Update advocate categories and availability without interrupting the rest of the system."
        isOpen={Boolean(editTarget)}
        onClose={closeModals}
        title="Edit advocate"
      >
        <form className="grid gap-4" onSubmit={onEdit}>
          <Input
            label="Full name"
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            value={form.name}
          />
          <Input disabled label="Email address" value={form.email} />
          <DomainPicker
            helperText="Update the advocate's active legal domains."
            onToggle={toggleCategory}
            selected={form.categories}
          />
          <Select
            label="Availability"
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                availability: event.target.value as AdvocateFormState["availability"]
              }))
            }
            value={form.availability}
          >
            <option value="true">Available</option>
            <option value="false">Unavailable</option>
          </Select>
          <div className="flex flex-col-reverse justify-end gap-3 pt-2 sm:flex-row">
            <Button onClick={closeModals} type="button" variant="ghost">
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

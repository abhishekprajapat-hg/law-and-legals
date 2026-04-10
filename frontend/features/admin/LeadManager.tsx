"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Table } from "@/components/ui/Table";
import { adminApi, caseApi, extractApiError } from "@/lib/api";
import { CASE_STATUS_OPTIONS } from "@/lib/constants";
import { extractUser, formatDate } from "@/lib/utils";
import type { CaseRecord, User } from "@/types";

export const LeadManager = () => {
  const [leads, setLeads] = useState<CaseRecord[]>([]);
  const [advocates, setAdvocates] = useState<User[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [selectedLead, setSelectedLead] = useState<CaseRecord | null>(null);
  const [selectedAdvocateId, setSelectedAdvocateId] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async (nextStatus = statusFilter) => {
    setIsLoading(true);
    try {
      const [leadResponse, advocateResponse] = await Promise.all([
        adminApi.leads(nextStatus ? { status: nextStatus } : undefined),
        adminApi.advocates()
      ]);

      setLeads(leadResponse.leads);
      setAdvocates(advocateResponse.advocates);
    } catch (loadError) {
      setError(extractApiError(loadError));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadData("");
  }, []);

  const eligibleAdvocates = useMemo(() => {
    if (!selectedLead) {
      return advocates;
    }

    return advocates.filter(
      (advocate) =>
        advocate.categories.includes(selectedLead.category) || !advocate.categories.length
    );
  }, [advocates, selectedLead]);

  const openReassign = (lead: CaseRecord) => {
    setSelectedLead(lead);
    const currentAdvocate = extractUser(lead.advocateId);
    setSelectedAdvocateId(currentAdvocate?.id || "");
  };

  const closeModal = () => {
    setSelectedLead(null);
    setSelectedAdvocateId("");
  };

  const handleReassign = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedLead || !selectedAdvocateId) {
      return;
    }

    setError(null);
    setStatusMessage(null);

    try {
      const response = await caseApi.reassign(selectedLead._id, selectedAdvocateId);
      setStatusMessage(response.message);
      closeModal();
      await loadData();
    } catch (submitError) {
      setError(extractApiError(submitError));
    }
  };

  const applyFilter = async (nextStatus: string) => {
    setStatusFilter(nextStatus);
    await loadData(nextStatus);
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Lead Control</p>
          <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">Review and reassign matters</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">
            Watch every incoming lead, inspect status progression, and move matters when firm
            capacity changes.
          </p>
        </div>
        <div className="w-full max-w-xs">
          <Select
            label="Filter by status"
            onChange={(event) => void applyFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="">All statuses</option>
            {CASE_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      </Card>
      {error ? <p className="text-sm text-zinc-400">{error}</p> : null}
      {statusMessage ? <p className="text-sm text-zinc-400">{statusMessage}</p> : null}
      {isLoading ? (
        <Card>
          <p className="text-sm text-zinc-400">Loading leads...</p>
        </Card>
      ) : (
        <>
          <div className="space-y-4 md:hidden">
            {leads.map((lead) => {
              const client = extractUser(lead.clientId);
              const advocate = extractUser(lead.advocateId);

              return (
                <article className="rounded-3xl border border-border bg-surface p-4" key={lead._id}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-lg font-semibold text-white">{lead.category}</p>
                    <Badge status={lead.status} />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{lead.description}</p>
                  <div className="mt-4 space-y-2 text-sm text-zinc-300">
                    <p>
                      <span className="text-zinc-500">Client:</span> {client?.name || "Client"}
                    </p>
                    <p>
                      <span className="text-zinc-500">Advocate:</span> {advocate?.name || "Unassigned"}
                    </p>
                    <p className="text-zinc-500">Submitted {formatDate(lead.createdAt)}</p>
                  </div>
                  <Button className="mt-4 w-full justify-center" variant="outline" onClick={() => openReassign(lead)}>
                    Reassign
                  </Button>
                </article>
              );
            })}
          </div>

          <div className="hidden md:block">
            <Table
              caption="Leads table"
              headers={["Category", "Client", "Advocate", "Submitted", "Status", "Actions"]}
            >
              {leads.map((lead) => {
                const client = extractUser(lead.clientId);
                const advocate = extractUser(lead.advocateId);

                return (
                  <tr key={lead._id}>
                    <td className="px-5 py-5">
                      <p className="font-semibold text-white">{lead.category}</p>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">{lead.description}</p>
                    </td>
                    <td className="px-5 py-5">
                      <p className="text-zinc-100">{client?.name || "Client"}</p>
                      <p className="mt-1 text-sm text-zinc-500">{client?.email || "Hidden"}</p>
                    </td>
                    <td className="px-5 py-5">
                      <p className="text-zinc-100">{advocate?.name || "Unassigned"}</p>
                      <p className="mt-1 text-sm text-zinc-500">{advocate?.email || "Pending assignment"}</p>
                    </td>
                    <td className="px-5 py-5 text-zinc-400">{formatDate(lead.createdAt)}</td>
                    <td className="px-5 py-5">
                      <Badge status={lead.status} />
                    </td>
                    <td className="px-5 py-5">
                      <Button variant="outline" onClick={() => openReassign(lead)}>
                        Reassign
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </Table>
          </div>
        </>
      )}
      <Modal
        description="Select the advocate who should own this matter next."
        isOpen={Boolean(selectedLead)}
        onClose={closeModal}
        title="Reassign lead"
      >
        <form className="grid gap-4" onSubmit={handleReassign}>
          <div className="rounded-2xl border border-border bg-black/40 px-4 py-4 text-sm text-zinc-400">
            <p className="font-medium text-white">{selectedLead?.category}</p>
            <p className="mt-2">{selectedLead?.description}</p>
          </div>
          <Select
            label="Advocate"
            onChange={(event) => setSelectedAdvocateId(event.target.value)}
            value={selectedAdvocateId}
          >
            <option value="">Select advocate</option>
            {eligibleAdvocates.map((advocate) => (
              <option key={advocate.id} value={advocate.id}>
                {advocate.name} ({advocate.availability ? "Available" : "Unavailable"})
              </option>
            ))}
          </Select>
          <div className="flex flex-col-reverse justify-end gap-3 pt-2 sm:flex-row">
            <Button onClick={closeModal} type="button" variant="ghost">
              Cancel
            </Button>
            <Button disabled={!selectedAdvocateId} type="submit">
              Save reassignment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

"use client";

import Link from "next/link";
import type { Route } from "next";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { Table } from "@/components/ui/Table";
import { getButtonClasses } from "@/components/ui/Button";
import { extractUser, formatDate } from "@/lib/utils";
import { CASE_STATUS_OPTIONS } from "@/lib/constants";
import type { CaseRecord, CaseStatus } from "@/types";

interface CaseTableProps {
  cases: CaseRecord[];
  emptyTitle: string;
  emptyDescription: string;
  showStatusControl?: boolean;
  onStatusChange?: (caseId: string, status: CaseStatus) => Promise<void>;
  primaryAction?: {
    label: string;
    href: Route;
  };
}

export const CaseTable = ({
  cases,
  emptyTitle,
  emptyDescription,
  showStatusControl = false,
  onStatusChange,
  primaryAction
}: CaseTableProps) => {
  if (!cases.length) {
    return (
      <EmptyState
        action={
          primaryAction ? (
            <Link className={getButtonClasses("primary")} href={primaryAction.href}>
              {primaryAction.label}
            </Link>
          ) : undefined
        }
        description={emptyDescription}
        title={emptyTitle}
      />
    );
  }

  return (
    <>
      <div className="space-y-4 md:hidden">
        {cases.map((caseItem) => {
          const client = extractUser(caseItem.clientId);
          const advocate = extractUser(caseItem.advocateId);

          return (
            <article className="rounded-3xl border border-border bg-surface p-4" key={caseItem._id}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-lg font-semibold text-white">{caseItem.category}</p>
                <Badge status={caseItem.status} />
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{caseItem.description}</p>
              <div className="mt-4 space-y-2 text-sm text-zinc-300">
                <p>
                  <span className="text-zinc-500">Client:</span> {client?.name || "Client"}
                </p>
                <p>
                  <span className="text-zinc-500">Advocate:</span> {advocate?.name || "Unassigned"}
                </p>
                <p className="text-zinc-500">Submitted {formatDate(caseItem.createdAt)}</p>
              </div>
              <div className="mt-4">
                {showStatusControl && onStatusChange ? (
                  <Select
                    defaultValue={caseItem.status}
                    onChange={(event) => void onStatusChange(caseItem._id, event.target.value as CaseStatus)}
                  >
                    {CASE_STATUS_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                ) : (
                  <Link
                    className={getButtonClasses("outline", "w-full justify-center")}
                    href={{
                      pathname: "/chat",
                      query: { caseId: caseItem._id }
                    }}
                  >
                    Open chat
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="hidden md:block">
        <Table
          caption="Cases table"
          headers={["Category", "Client", "Advocate", "Submitted", "Status", "Actions"]}
        >
          {cases.map((caseItem) => {
            const client = extractUser(caseItem.clientId);
            const advocate = extractUser(caseItem.advocateId);

            return (
              <tr key={caseItem._id} className="align-top">
                <td className="px-5 py-5">
                  <p className="font-semibold text-white">{caseItem.category}</p>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">{caseItem.description}</p>
                </td>
                <td className="px-5 py-5 text-zinc-300">
                  <p>{client?.name || "Client"}</p>
                  <p className="mt-1 text-xs text-zinc-500">{client?.email || "Private"}</p>
                </td>
                <td className="px-5 py-5 text-zinc-300">
                  <p>{advocate?.name || "Unassigned"}</p>
                  <p className="mt-1 text-xs text-zinc-500">{advocate?.email || "Awaiting assignment"}</p>
                </td>
                <td className="px-5 py-5 text-zinc-400">{formatDate(caseItem.createdAt)}</td>
                <td className="px-5 py-5">
                  <Badge status={caseItem.status} />
                </td>
                <td className="px-5 py-5">
                  {showStatusControl && onStatusChange ? (
                    <Select
                      className="min-w-[170px]"
                      defaultValue={caseItem.status}
                      onChange={(event) => void onStatusChange(caseItem._id, event.target.value as CaseStatus)}
                    >
                      {CASE_STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  ) : (
                    <Link
                      className="text-sm font-medium text-white underline decoration-zinc-700 underline-offset-4"
                      href={{
                        pathname: "/chat",
                        query: { caseId: caseItem._id }
                      }}
                    >
                      Open chat
                    </Link>
                  )}
                </td>
              </tr>
            );
          })}
        </Table>
      </div>
    </>
  );
};

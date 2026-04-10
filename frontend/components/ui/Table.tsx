import type { ReactNode } from "react";

interface TableProps {
  headers: string[];
  children: ReactNode;
  caption?: string;
}

export const Table = ({ headers, children, caption }: TableProps) => (
  <div className="overflow-hidden rounded-3xl border border-border bg-surface">
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] divide-y divide-border text-left text-xs sm:text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="bg-black/40">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:px-5 sm:py-4 sm:text-xs sm:tracking-[0.2em]"
                scope="col"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </div>
  </div>
);

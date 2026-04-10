import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/utils";
import type { CaseRecord, DashboardSummaryResponse } from "@/types";

interface DashboardOverviewProps {
  heading: string;
  description: string;
  data: DashboardSummaryResponse;
}

const StatCard = ({ label, value }: { label: string; value: number }) => (
  <Card className="bg-black/30">
    <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">{label}</p>
    <p className="mt-5 text-3xl font-semibold text-white sm:text-4xl">{value}</p>
  </Card>
);

const RecentCase = ({ item }: { item: CaseRecord }) => (
  <div className="rounded-3xl border border-border bg-black/30 p-5">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-lg font-semibold text-white">{item.category}</p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">{item.description}</p>
      </div>
      <Badge status={item.status} />
    </div>
    <p className="mt-4 text-xs uppercase tracking-[0.24em] text-zinc-500">
      Submitted {formatDate(item.createdAt)}
    </p>
  </div>
);

export const DashboardOverview = ({ heading, description, data }: DashboardOverviewProps) => {
  const statItems = [
    { label: "Total Cases", value: data.summary.totalCases },
    { label: "New", value: data.summary.new },
    { label: "Assigned", value: data.summary.assigned },
    { label: "In Progress", value: data.summary.in_progress },
    { label: "Closed", value: data.summary.closed }
  ];

  return (
    <div className="space-y-8">
      <Card className="bg-black/30">
        <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Overview</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">{heading}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">{description}</p>
      </Card>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {statItems.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>
      <section className="space-y-5">
        <div>
          <p className="text-xl font-semibold text-white">Recent activity</p>
          <p className="mt-2 text-sm text-zinc-500">The latest matters flowing through your workspace.</p>
        </div>
        {data.recentCases.length ? (
          <div className="space-y-4">
            {data.recentCases.map((item) => (
              <RecentCase item={item} key={item._id} />
            ))}
          </div>
        ) : (
          <EmptyState
            description="New case activity will appear here once matters start moving through the system."
            title="No recent activity yet"
          />
        )}
      </section>
    </div>
  );
};

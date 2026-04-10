import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export const EmptyState = ({ title, description, action }: EmptyStateProps) => (
  <Card className="border-dashed text-center">
    <p className="text-lg font-semibold text-white">{title}</p>
    <p className="mt-3 max-w-xl text-sm text-zinc-400">{description}</p>
    {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
  </Card>
);

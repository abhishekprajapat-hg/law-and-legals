"use client";

import { useState, type ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

interface AppShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const AppShell = ({ title, subtitle, children }: AppShellProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex min-h-screen">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex min-h-screen flex-1 flex-col lg:pl-0">
          <Navbar
            title={title}
            subtitle={subtitle}
            onMenuClick={() => setSidebarOpen((current) => !current)}
          />
          <main className="flex-1 px-4 py-6 sm:py-8 md:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
};

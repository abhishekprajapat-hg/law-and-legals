"use client";

import type { PropsWithChildren } from "react";
import { AuthProvider } from "@/features/auth/AuthProvider";

export const Providers = ({ children }: PropsWithChildren) => {
  return <AuthProvider>{children}</AuthProvider>;
};

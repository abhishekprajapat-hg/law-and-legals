"use client";

import type { Route } from "next";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DEFAULT_ROUTE_BY_ROLE, getLoginRouteForPath } from "@/lib/constants";
import { useAuth } from "@/hooks/useAuth";
import type { Role } from "@/types";

export const useProtectedRoute = (allowedRoles?: Role[]) => {
  const router = useRouter();
  const pathname = usePathname();
  const auth = useAuth();

  useEffect(() => {
    if (auth.isLoading) {
      return;
    }

    if (!auth.user) {
      const loginRoute = getLoginRouteForPath(pathname);
      router.replace(`${loginRoute}?next=${encodeURIComponent(pathname)}` as Route);
      return;
    }

    if (allowedRoles && !allowedRoles.includes(auth.user.role)) {
      router.replace(DEFAULT_ROUTE_BY_ROLE[auth.user.role] as Route);
    }
  }, [allowedRoles, auth.isLoading, auth.user, pathname, router]);

  return {
    user: auth.user,
    isLoading: auth.isLoading,
    hasAccess: auth.user ? !allowedRoles || allowedRoles.includes(auth.user.role) : false
  };
};

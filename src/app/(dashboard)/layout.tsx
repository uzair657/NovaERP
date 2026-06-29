import { redirect } from "next/navigation";

import { getSession } from "@/lib/session";
import { AppShell } from "@/components/layout/app-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Authoritative auth check. Middleware already did an optimistic redirect,
  // but this is the real trust boundary (and where RBAC will hook in next).
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  return <AppShell>{children}</AppShell>;
}

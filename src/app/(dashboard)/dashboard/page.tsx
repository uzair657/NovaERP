import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Users, Building2, FileBarChart } from "lucide-react";

import { getCurrentUser } from "@/lib/session";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = { title: "Dashboard" };

const QUICK_LINKS = [
  { title: "Employees", href: "/employees", icon: Users, desc: "Manage your people" },
  { title: "Departments", href: "/departments", icon: Building2, desc: "Org structure" },
  { title: "Reports", href: "/reports", icon: FileBarChart, desc: "Export & analyze" },
];

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back, {firstName}
        </h1>
        <p className="text-sm text-muted-foreground">
          Your workspace is ready. KPI cards, activity, and charts arrive with the
          Dashboard module.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_LINKS.map(({ title, href, icon: Icon, desc }) => (
          <Link key={href} href={href} className="group">
            <Card className="transition-colors hover:border-primary/40 hover:bg-accent/40">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <div className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </div>
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-1 text-sm">
                    {title}
                    <ArrowUpRight className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-xs">{desc}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Signed in</CardTitle>
          <CardDescription>Authentication and the app shell are live.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">Name</p>
            <p className="font-medium">{user?.name}</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">Email</p>
            <p className="font-medium">{user?.email}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

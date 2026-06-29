import {
  LayoutDashboard,
  Users,
  Building2,
  FileBarChart,
  ScrollText,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /**
   * Permission required to see this item. Left undefined = always visible.
   * Once RBAC lands, the sidebar filters items the user can't access.
   */
  permission?: string;
}

export interface NavSection {
  label?: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    items: [{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Organization",
    items: [
      { title: "Employees", href: "/employees", icon: Users, permission: "employee.view" },
      { title: "Departments", href: "/departments", icon: Building2, permission: "department.view" },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Reports", href: "/reports", icon: FileBarChart, permission: "report.view" },
      { title: "Audit Logs", href: "/audit-logs", icon: ScrollText, permission: "audit.view" },
    ],
  },
  {
    label: "System",
    items: [{ title: "Settings", href: "/settings", icon: Settings, permission: "settings.view" }],
  },
];

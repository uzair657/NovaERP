import Link from "next/link";
import { Boxes } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Brand panel — hidden on small screens */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-zinc-950 p-12 text-zinc-50 lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <Link href="/" className="relative flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Boxes className="size-4.5" />
          </div>
          <span className="text-base font-semibold tracking-tight">NovaERP</span>
        </Link>

        <div className="relative max-w-md space-y-4">
          <p className="text-2xl font-medium leading-snug tracking-tight">
            The operating system for your organization.
          </p>
          <p className="text-sm leading-relaxed text-zinc-400">
            Employees, departments, reporting, and audit — unified in one calm,
            fast workspace built for teams that take their data seriously.
          </p>
        </div>

        <p className="relative text-xs text-zinc-500">
          © {new Date().getFullYear()} NovaERP. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="mb-8 flex items-center gap-2.5 lg:hidden"
          >
            <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Boxes className="size-4.5" />
            </div>
            <span className="text-base font-semibold tracking-tight">NovaERP</span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import {
  Boxes,
  CheckCircle2,
  Database,
  LayoutDashboard,
  Settings,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/blueprint", label: "Blueprint", icon: Boxes },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="hidden border-r border-border/70 bg-background/80 px-4 py-5 backdrop-blur lg:flex lg:flex-col">
        <Link href="/" className="flex items-center gap-3 px-2" aria-label="Baseline Product home">
          <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">Baseline Product</p>
            <p className="mt-1 text-xs text-muted-foreground">Milestone 1</p>
          </div>
        </Link>

        <nav className="mt-8 grid gap-1" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Button key={item.href} variant="ghost" className="justify-start text-muted-foreground" asChild>
                <Link href={item.href}>
                  <Icon className="size-4" aria-hidden="true" />
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </nav>

        <div className="mt-auto space-y-4 rounded-lg border border-border/80 bg-card/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Foundation status</p>
              <p className="mt-1 text-xs text-muted-foreground">Ready for Supabase credentials</p>
            </div>
            <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
          </div>
          <Separator />
          <Badge variant="success" className="w-fit">Build baseline</Badge>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex min-w-0 items-center gap-3 lg:hidden" aria-label="Baseline Product home">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Baseline Product</p>
                <p className="text-xs text-muted-foreground">Milestone 1</p>
              </div>
            </Link>

            <div className="hidden lg:block">
              <p className="text-xs uppercase text-muted-foreground">Foundation workspace</p>
              <p className="text-sm font-medium">Baseline Product Blueprint</p>
            </div>

            <Button variant="outline" size="sm" asChild>
              <Link href="/settings">
                <Database className="size-4" aria-hidden="true" />
                Supabase
              </Link>
            </Button>
          </div>
        </header>

        <main className="flex-1 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pb-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>

        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 py-2 backdrop-blur lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-md grid-cols-3 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex h-14 flex-col items-center justify-center gap-1 rounded-md text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleDashed, Settings2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { foundationStats, milestoneTracks, platformChecks } from "@/lib/app-data";

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-3">
          <Badge variant="success" className="w-fit">Milestone 1 Foundation</Badge>
          <div className="max-w-3xl space-y-2">
            <h1 className="text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">
              Baseline product foundation
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              A production-minded starting point for the Baseline Product Blueprint with routing, responsive layout, design tokens, and Supabase-ready boundaries.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row lg:justify-end">
          <Button asChild>
            <Link href="/blueprint">
              View blueprint
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/settings">
              <Settings2 className="size-4" aria-hidden="true" />
              Environment
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Foundation status summary">
        {foundationStats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-3">
                <CardDescription>{stat.label}</CardDescription>
                <Badge variant={stat.tone === "success" ? "success" : "warning"}>{stat.value}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-muted-foreground">{stat.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3" aria-label="Milestone tracks">
        {milestoneTracks.map((track) => (
          <Card key={track.title}>
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <CardTitle>{track.title}</CardTitle>
                  <CardDescription>{track.description}</CardDescription>
                </div>
                <Badge variant={track.status === "Complete" ? "success" : "warning"}>{track.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />
              <ul className="grid gap-3 text-sm text-muted-foreground">
                {track.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]" aria-label="Build readiness">
        <Card>
          <CardHeader>
            <CardTitle>Foundation checklist</CardTitle>
            <CardDescription>Baseline capabilities expected before feature work begins.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-3 text-sm text-muted-foreground">
              {platformChecks.map((check) => (
                <li key={check} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Next milestone runway</CardTitle>
            <CardDescription>The foundation is structured so product-specific workflows can attach without reshaping the app.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              "Replace baseline copy with final product entities and metrics.",
              "Add Supabase schema, row-level security, and typed generated database definitions.",
              "Introduce authenticated routes once the product access model is confirmed.",
              "Connect real data reads inside Server Components and mutations through Server Actions.",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-md border border-border/80 bg-background/45 p-3">
                <CircleDashed className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                <p className="text-sm leading-6 text-muted-foreground">{item}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

import { CheckCircle2, Compass } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { blueprintAreas } from "@/lib/app-data";

export const metadata = {
  title: "Blueprint",
};

export default function BlueprintPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <Badge variant="secondary" className="w-fit">Baseline Product Blueprint</Badge>
        <div className="max-w-3xl space-y-2">
          <h1 className="text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">Milestone map</h1>
          <p className="text-base leading-7 text-muted-foreground">
            The foundation is organized around the core product areas that future milestones can replace with exact domain entities, permissions, and workflows.
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2" aria-label="Blueprint areas">
        {blueprintAreas.map((area) => (
          <Card key={area.name}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <CardTitle>{area.name}</CardTitle>
                  <CardDescription>{area.summary}</CardDescription>
                </div>
                <Badge variant={area.state === "Prepared" ? "warning" : "success"}>{area.state}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Compass className="size-4 text-primary" aria-hidden="true" />
                <span>{area.owner}</span>
              </div>
              <Separator />
              <ul className="grid gap-3 text-sm text-muted-foreground">
                {area.acceptance.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}

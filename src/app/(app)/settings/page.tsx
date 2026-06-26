import { CheckCircle2, KeyRound, LockKeyhole, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { envKeys } from "@/lib/app-data";
import { hasSupabasePublicEnv } from "@/lib/supabase/public-config";

export const metadata = {
  title: "Settings",
};

function getKeyState(key: string) {
  if (key === "SUPABASE_SERVICE_ROLE_KEY") {
    return process.env.SUPABASE_SERVICE_ROLE_KEY ? "Configured" : "Not configured";
  }

  if (key === "NEXT_PUBLIC_APP_URL") {
    return process.env.NEXT_PUBLIC_APP_URL ? "Configured" : "Default local URL";
  }

  return process.env[key] ? "Configured" : "Not configured";
}

export default function SettingsPage() {
  const supabaseReady = hasSupabasePublicEnv();

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <Badge variant="secondary" className="w-fit">Environment</Badge>
        <div className="max-w-3xl space-y-2">
          <h1 className="text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">Platform settings</h1>
          <p className="text-base leading-7 text-muted-foreground">
            The app is ready to connect to Supabase once the public project URL and anonymous key are supplied in the environment.
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]" aria-label="Configuration status">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <CardTitle>Supabase status</CardTitle>
                <CardDescription>Connection readiness without exposing secrets.</CardDescription>
              </div>
              {supabaseReady ? (
                <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
              ) : (
                <TriangleAlert className="size-5 text-warning" aria-hidden="true" />
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge variant={supabaseReady ? "success" : "warning"} className="w-fit">
              {supabaseReady ? "Ready to connect" : "Credentials needed"}
            </Badge>
            <p className="text-sm leading-6 text-muted-foreground">
              The Supabase clients are created only inside helper functions, so missing credentials do not initialize a failing client during build time.
            </p>
            <Separator />
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <LockKeyhole className="size-4 text-primary" aria-hidden="true" />
              <span>Server-only secrets remain outside browser bundles.</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Environment contract</CardTitle>
            <CardDescription>Keys expected by the foundation and future Supabase work.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {envKeys.map((item) => (
              <div key={item.key} className="grid gap-2 sm:grid-cols-[14rem_1fr] sm:items-center">
                <Label htmlFor={item.key} className="font-mono text-xs text-muted-foreground">
                  {item.key}
                </Label>
                <div className="space-y-2">
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                    <Input id={item.key} value={getKeyState(item.key)} readOnly className="pl-9" />
                  </div>
                  <p className="text-xs leading-5 text-muted-foreground">{item.scope}. {item.purpose}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

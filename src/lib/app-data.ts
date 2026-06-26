export const foundationStats = [
  {
    label: "App foundation",
    value: "Ready",
    detail: "Next.js 15, React 19, TypeScript, and App Router are in place.",
    tone: "success",
  },
  {
    label: "Design system",
    value: "shadcn",
    detail: "Token-driven UI primitives are ready for product screens.",
    tone: "success",
  },
  {
    label: "Data layer",
    value: "Prepared",
    detail: "Supabase helpers are isolated until credentials are added.",
    tone: "warning",
  },
  {
    label: "Responsive shell",
    value: "Mobile first",
    detail: "Navigation and layouts start compact and scale up cleanly.",
    tone: "success",
  },
] as const;

export const milestoneTracks = [
  {
    title: "Core product shell",
    status: "Complete",
    description: "Persistent navigation, dashboard layout, and route structure for the baseline product.",
    items: ["App Router layout", "Mobile bottom navigation", "Desktop sidebar", "Baseline dashboard"],
  },
  {
    title: "Interface foundation",
    status: "Complete",
    description: "Theme tokens and shadcn-style primitives that keep future screens consistent.",
    items: ["Button", "Card", "Badge", "Input", "Label", "Separator"],
  },
  {
    title: "Supabase readiness",
    status: "Prepared",
    description: "Environment contracts and lazy client factories are ready for project credentials.",
    items: ["Browser client", "Server client", "Typed database placeholder", "Health endpoint"],
  },
] as const;

export const platformChecks = [
  "Next.js 15 App Router structure",
  "React 19 compatible component patterns",
  "Strict TypeScript configuration",
  "Tailwind CSS v4 theme tokens",
  "shadcn/ui source-owned primitives",
  "Supabase environment contract",
  "Mobile-first responsive shell",
  "Baseline loading, error, and not-found states",
] as const;

export const blueprintAreas = [
  {
    name: "Product Core",
    owner: "Milestone 1",
    state: "Foundation",
    summary: "The main product surface is ready for baseline workflows, data cards, and role-aware modules.",
    acceptance: ["Primary route renders", "Navigation is persistent", "Dashboard sections are composed from reusable primitives"],
  },
  {
    name: "Data and Auth",
    owner: "Supabase",
    state: "Prepared",
    summary: "Supabase is not initialized at module scope, so builds remain safe without runtime secrets.",
    acceptance: ["Public env keys documented", "Server cookies are wired lazily", "Service role key stays server-only"],
  },
  {
    name: "Experience System",
    owner: "Design",
    state: "Foundation",
    summary: "The UI uses shared tokens, accessible controls, and compact surfaces suitable for repeated work.",
    acceptance: ["Token colors drive surfaces", "Cards remain flat and scannable", "Mobile layout is the starting point"],
  },
  {
    name: "Operational Readiness",
    owner: "Platform",
    state: "Prepared",
    summary: "Health checks, typed configuration, and baseline states make the next milestone easier to verify.",
    acceptance: ["Health route exists", "Empty states are designed", "Build scripts are defined"],
  },
] as const;

export const envKeys = [
  {
    key: "NEXT_PUBLIC_APP_URL",
    scope: "Browser and server",
    purpose: "Canonical local or deployed app URL.",
  },
  {
    key: "NEXT_PUBLIC_SUPABASE_URL",
    scope: "Browser and server",
    purpose: "Supabase project URL used by public clients.",
  },
  {
    key: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    scope: "Browser and server",
    purpose: "Supabase anonymous key for browser-safe access.",
  },
  {
    key: "SUPABASE_SERVICE_ROLE_KEY",
    scope: "Server only",
    purpose: "Privileged Supabase access for future server-side jobs.",
  },
] as const;

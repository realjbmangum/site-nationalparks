/// <reference types="astro/client" />

type D1Database = import('@cloudflare/workers-types').D1Database;
type KVNamespace = import('@cloudflare/workers-types').KVNamespace;
type ScheduledEvent = import('@cloudflare/workers-types').ScheduledEvent;
type ExecutionContext = import('@cloudflare/workers-types').ExecutionContext;

type Runtime = import('@astrojs/cloudflare').Runtime<Env>;

interface Env {
  DB: D1Database;
  NPS_CACHE: KVNamespace;
  NPS_API_KEY: string;
  SENDGRID_API_KEY?: string;
  UNSUBSCRIBE_SECRET?: string;
  UNSUBSCRIBE_REQUIRE_SIGNATURE?: string;
  UNSUBSCRIBE_CUTOFF_ISO?: string;
  TURNSTILE_SECRET_KEY?: string;
  PUBLIC_TURNSTILE_SITE_KEY?: string;
}

declare namespace App {
  interface Locals extends Runtime {}
}

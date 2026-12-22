import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page not found | Janiqas',
  description: 'The page you are looking for could not be found. Explore Janiqas skincare instead.',
};

export default function NotFound() {
  return (
    <main className="relative isolate flex flex-1 items-center overflow-hidden bg-background">
      <div className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full border border-accent/15 sm:-right-20 sm:-top-64 sm:h-[44rem] sm:w-[44rem]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-[22rem] w-[22rem] rounded-full border border-accent/10 sm:right-0 sm:-top-40 sm:h-[32rem] sm:w-[32rem]" aria-hidden="true" />

      <section className="container-page relative flex min-h-[520px] flex-col items-center justify-center py-20 text-center sm:min-h-[620px]">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
          <Sparkles className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-7 text-xs font-medium uppercase tracking-[0.28em] text-accent">A little detour</p>
        <p className="mt-3 font-display text-8xl font-medium leading-none tracking-tight text-primary sm:text-9xl" aria-label="Error 404">
          404
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-3xl font-medium leading-tight sm:text-5xl">
          This page couldn’t be found.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The link may have moved, or the address might have a little typo. Let’s get you back to something lovely.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
          </Link>
          <Link
            href="/products"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 text-sm font-medium transition-colors hover:border-accent/50 hover:bg-secondary"
          >
            Explore products <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

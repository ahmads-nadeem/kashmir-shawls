import Link from 'next/link';
import { ArrowRight, Droplets, Leaf, Sparkles } from 'lucide-react';

const principles = [
  {
    icon: Droplets,
    title: 'Care that fits real life',
    description: 'A thoughtful routine should feel easy to return to. We focus on everyday essentials that make caring for your skin feel simple.',
  },
  {
    icon: Leaf,
    title: 'Thoughtful by design',
    description: 'We believe good care starts with considered choices, clear information, and respect for the people who use our products.',
  },
  {
    icon: Sparkles,
    title: 'Confidence in every step',
    description: 'From choosing a product to using it in your routine, the experience should feel welcoming, clear, and made with care.',
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute -right-28 -top-40 h-[28rem] w-[28rem] rounded-full border border-primary-foreground/15 sm:-right-20 sm:-top-56 sm:h-[42rem] sm:w-[42rem]" />
        <div className="pointer-events-none absolute -right-12 -top-24 h-[20rem] w-[20rem] rounded-full border border-primary-foreground/10 sm:-right-2 sm:-top-40 sm:h-[30rem] sm:w-[30rem]" />
        <div className="container-page relative flex min-h-[430px] flex-col items-center justify-center py-16 text-center sm:min-h-[540px] sm:py-24">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-primary-foreground/75">
            <Sparkles className="h-4 w-4" aria-hidden /> The Janiqas story
          </p>
          <h1 className="mt-7 max-w-4xl font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
            Care with intention.<br className="hidden sm:block" /> Made for every day.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-primary-foreground/80 sm:text-lg">
            Janiqas is built around a simple idea: caring for your skin should feel considered, uncomplicated, and yours.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/40 px-7 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary"
          >
            Explore our products <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.28em] text-primary-foreground/55 sm:bottom-7">
            Thoughtful care · Janiqas
          </span>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">Why we are here</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">
            Your routine should feel like care, not a chore.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Skincare can get complicated quickly. We want to make the everyday feel a little more intentional: products that are easy to understand, simple to make part of your routine, and a pleasure to come back to.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">What guides us</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Our approach to everyday care</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-2xl border border-border/70 bg-card p-6 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <p className="mt-6 text-xs font-medium uppercase tracking-widest text-accent">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card px-6 py-10 text-center sm:px-12 sm:py-14">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">Your ritual starts here</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Find what feels right for you.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore the Janiqas collection and build a routine at your own pace.
          </p>
          <Link href="/products" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent/60 underline-offset-4 hover:text-accent">
            Browse products <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}

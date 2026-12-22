import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import ContactForm from '@/components/contact/ContactForm';

const topics = [
  { title: 'Product questions', text: 'Need help choosing something for your routine?' },
  { title: 'Order support', text: 'Have a question about an order or delivery?' },
  { title: 'Something else', text: 'We are happy to hear your feedback and ideas.' },
];

export default function ContactPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute -right-24 -top-36 h-[28rem] w-[28rem] rounded-full border border-primary-foreground/15 sm:-right-16 sm:-top-52 sm:h-[40rem] sm:w-[40rem]" />
        <div className="container-page relative py-16 sm:py-24">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-primary-foreground/75">
            <Sparkles className="h-4 w-4" aria-hidden /> We are here to help
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.04] tracking-tight sm:text-7xl">
            Let’s talk about your care.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/80 sm:text-lg">
            Questions about a product, your order, or anything Janiqas? Send us a note and our team will be glad to help.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <aside>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">Get in touch</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">How can we help?</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Choose a topic and share a few details in the form. We’ll make sure your message reaches the right place.
          </p>

          <div className="mt-8 space-y-3">
            {topics.map((topic) => (
              <div key={topic.title} className="rounded-xl border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">{topic.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{topic.text}</p>
              </div>
            ))}
          </div>

          <Link href="/products" className="mt-7 inline-flex items-center gap-2 text-sm font-medium hover:text-accent">
            Browse products <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </aside>

        <ContactForm recipient={process.env.NEXT_PUBLIC_CONTACT_EMAIL} />
      </section>
    </main>
  );
}

'use client';

import { type FormEvent } from 'react';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';

export default function ContactForm({ recipient }: { recipient?: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recipient) return;

    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Janiqas contact: ${formData.get('topic')}`);
    const body = encodeURIComponent(
      `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`,
    );
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
          <MessageCircle className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
          <p className="text-sm text-muted-foreground">We’d love to hear from you.</p>
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">Your name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Name" className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20" />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20" />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className="mb-2 block text-sm font-medium">What can we help with?</label>
          <select id="contact-topic" name="topic" defaultValue="" required className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20">
            <option value="" disabled>Select a topic</option>
            <option>Product question</option>
            <option>Order support</option>
            <option>Feedback</option>
            <option>Something else</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">Your message</label>
          <textarea id="contact-message" name="message" required rows={5} placeholder="Write your message here..." className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20" />
        </div>

        {recipient ? (
          <>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              Submitting opens your email app with the message ready to send.
            </p>
            <button type="submit" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto">
              Send message <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </>
        ) : (
          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            Set <code>NEXT_PUBLIC_CONTACT_EMAIL</code> to enable message submission.
          </p>
        )}
      </form>
    </div>
  );
}

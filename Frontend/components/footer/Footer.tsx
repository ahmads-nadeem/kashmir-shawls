import Link from 'next/link';
// import { Leaf, FlaskConical, Rabbit, Mail } from 'lucide-react';
import Image from 'next/image';

const customerSupport = [
  {label: 'Contact Us', href: '/contact'},
  {label: 'Order Tracking', href: '/order-tracking'},
  {label: 'FAQ', href: '/faq'},
]

export default function Footer() {
  return (
    <footer className="site-footer px-5 mt-24 border-t border-border/70 bg-card">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-semibold"><Image src="/logo.png" alt="Kashmir Shawls" width={1024} height={1024} className="h-16 w-16 object-contain sm:h-20 sm:w-20" priority /></p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Small-batch, high-performance serums formulated for visible radiance — and
            made with clean, considered ingredients.
          </p>
          <div className="mt-5 flex gap-3 text-muted-foreground">
            <a href="#" aria-label="Tiktok" className=" text-red-800 rounded-full border p-2 transition-colors hover:bg-secondary hover:text-foreground">
              <svg
                xmlns="http://w3.org"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>

            <a href="#" aria-label="Youtube" className="text-red-800 rounded-full border p-2 transition-colors hover:bg-secondary hover:text-foreground">
              <svg
                xmlns="http://w3.org"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>

            </a>

            <a href="#" aria-label="Instagram" className="text-red-800 rounded-full border p-2 transition-colors hover:bg-secondary hover:text-foreground">
              <svg
                xmlns="http://w3.org"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>

            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foreground/70">Products</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link href="/shop" className="hover:text-foreground">Shawls</Link></li>
            <li><Link href="/shop?concern=Glow" className="hover:text-foreground">Suits</Link></li>
            <li><Link href="/shop?concern=Hydration" className="hover:text-foreground">Kashmiri Kurte</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foreground/70">Customer Support</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {customerSupport.map((item) => (
              <li key={item.href} className="flex items-center gap-2">
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foreground/70">Stay in touch</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Sign in to track your order history, receive updates, and get exclusive offers.
          </p>
          <form className="mt-4 flex gap-2" action="/shop">
            <label htmlFor="newsletter" className="sr-only">Email address</label>
            <input
              id="newsletter"
              type="email"
              required
              placeholder="Email / Phone Number"
              className="h-10 w-full min-w-0 rounded-full border border-input bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              className="cursor-pointer inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Janiqas. All rights reserved.</p>
          <p>Chose Best Because you are Unique</p>
        </div>
      </div>
    </footer>
  );
}

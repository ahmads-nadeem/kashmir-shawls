import Link from 'next/link';
import { Leaf, FlaskConical, Rabbit, Mail} from 'lucide-react';
import Image from 'next/image';
// Instagram, Twitter, Facebook 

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
          {/* <div className="mt-5 flex gap-3 text-muted-foreground">
            <a href="#" aria-label="Instagram" className="rounded-full border p-2 transition-colors hover:bg-secondary hover:text-foreground">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Twitter" className="rounded-full border p-2 transition-colors hover:bg-secondary hover:text-foreground">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="rounded-full border p-2 transition-colors hover:bg-secondary hover:text-foreground">
              <Facebook className="h-4 w-4" />
            </a>
          </div> */}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foreground/70">Shop</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link href="/shop" className="hover:text-foreground">All serums</Link></li>
            <li><Link href="/shop?concern=Glow" className="hover:text-foreground">Glow &amp; brightening</Link></li>
            <li><Link href="/shop?concern=Hydration" className="hover:text-foreground">Hydration</Link></li>
            <li><Link href="/shop?concern=Fine+lines+%26+texture" className="hover:text-foreground">Anti-aging</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foreground/70">Our promise</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Leaf className="h-4 w-4 text-accent" /> Clean ingredients</li>
            <li className="flex items-center gap-2"><FlaskConical className="h-4 w-4 text-accent" /> Dermatologist tested</li>
            <li className="flex items-center gap-2"><Rabbit className="h-4 w-4 text-accent" /> Cruelty free</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-foreground/70">Stay in touch</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Skincare rituals and early access to limited drops.
          </p>
          <form className="mt-4 flex gap-2" action="/shop">
            <label htmlFor="newsletter" className="sr-only">Email address</label>
            <input
              id="newsletter"
              type="email"
              required
              placeholder="Your email"
              className="h-10 w-full min-w-0 rounded-full border border-input bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" /> Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Janiqas. All rights reserved.</p>
          {/* {new Date().getFullYear()} */}
          <p>Crafted with care for your skin.</p>
        </div>
      </div>
    </footer>
  );
}

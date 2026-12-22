import Image from 'next/image';

export default function Loading() {
  return (
    <main
      className="fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background"
      role="status"
      aria-label="Loading Kashmir Shawls"
    >
      <div className="relative flex flex-col items-center">
        <div className="absolute -inset-8 animate-ping rounded-full border border-accent/15 [animation-duration:2.4s]" aria-hidden="true" />
        <Image src="/logo.png" alt="Kashmir Shawls" width={1024} height={1024} className="relative h-40 w-40 animate-pulse object-contain sm:h-48 sm:w-48" priority />
        <span className="mt-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Crafted with care in Kashmir</span>
        <span className="mt-7 h-px w-24 overflow-hidden bg-border" aria-hidden="true">
          <span className="block h-full w-1/2 origin-left animate-pulse bg-accent" />
        </span>
      </div>
      <span className="sr-only">Loading, please wait.</span>
    </main>
  );
}

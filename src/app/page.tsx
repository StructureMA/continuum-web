import Link from "next/link";
import { SpinningLogo } from "@/components/SpinningLogo";

export default function Home() {
  return (
    <>
      {/* ── Above the fold — the question, nothing else ── */}
      <section className="min-h-svh flex flex-col items-center justify-center px-6">
        <h1 className="text-[clamp(1.75rem,5vw,3.25rem)] tracking-tight text-center leading-tight">
          <span className="text-foreground/90">What will your memory say about you</span>
          <span className="text-violet">?</span>
        </h1>
        <SpinningLogo />
      </section>

      {/* ── Below the fold — earns its place ── */}
      <section className="mx-auto max-w-2xl px-6 pb-32">
        <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-foreground/80 font-light leading-relaxed mb-24">
          continuum is a living record of who you are — built slowly, honestly,
          on your own terms.
        </p>

        <div className="space-y-20">
          <div>
            <h2 className="text-[14px] text-violet uppercase tracking-widest mb-5">
              What it is
            </h2>
            <p className="text-[15px] text-foreground/70 leading-relaxed">
              A place to build something that outlasts you. Not a memorial — a
              portrait. Made from the things you actually said, the photos you
              actually took, the answers you gave when the questions caught you
              off guard. Something the people you love can hold.
            </p>
          </div>

          <div>
            <h2 className="text-[14px] text-violet uppercase tracking-widest mb-5">
              Who builds it
            </h2>
            <p className="text-[15px] text-foreground/70 leading-relaxed">
              You do. One question at a time, arriving when you least expect it.
              Your phone&apos;s own AI reads your photos, messages, and notes — on
              your device, never leaving it — to understand who you are at your
              best. Then it helps you say what you actually mean.
            </p>
          </div>

          <div>
            <h2 className="text-[14px] text-violet uppercase tracking-widest mb-5">
              Why it matters
            </h2>
            <p className="text-[15px] text-foreground/70 leading-relaxed">
              Because the people who love you will one day try to piece together
              who you were. And they&apos;ll wish they had more than photos and
              guesses. continuum gives them something real — something you chose
              to leave behind, on purpose, in your own words.
            </p>
          </div>
        </div>

        {/* App Store placeholder */}
        <div className="mt-24 pt-12 border-t border-white/5">
          <p className="text-muted text-[13px] mb-4">Coming to iOS</p>
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-surface border border-white/5 text-foreground/60 text-[14px]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className="opacity-50">
              <path d="M15.52 14.29c-.36.82-.53 1.19-.99 1.91-.64.99-1.55 2.23-2.67 2.24-1 .01-1.26-.65-2.62-.64-1.36.01-1.65.66-2.65.65-1.12-.01-1.98-1.12-2.62-2.11C2.48 13.84 2.33 10.98 3.48 9.47c.82-1.08 2.1-1.71 3.28-1.71 1.22 0 1.98.65 2.99.65.98 0 1.57-.66 2.98-.66 1.04 0 2.18.56 2.99 1.54-2.63 1.44-2.2 5.2.4 6.34-.5 1.16-.74 1.66-1.6 2.66zM12.14 5.88c.5-.64.88-1.54.74-2.46-.82.05-1.77.58-2.33 1.26-.5.61-.92 1.52-.76 2.4.89.03 1.82-.5 2.35-1.2z"/>
            </svg>
            App Store — Coming Soon
          </div>
        </div>

        {/* Navigation to other pages */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PageLink
            href="/what"
            title="What is continuum"
            desc="The long, honest answer"
          />
          <PageLink
            href="/how"
            title="How it works"
            desc="Plain language, step by step"
          />
          <PageLink
            href="/privacy"
            title="Privacy"
            desc="The most important page on this site"
          />
          <PageLink
            href="/about"
            title="The person behind it"
            desc="Why this exists"
          />
        </div>
      </section>
    </>
  );
}

function PageLink({
  href,
  title,
  desc,
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="group block p-5 rounded-xl bg-surface/50 border border-white/5 hover:border-violet/20 transition-colors"
    >
      <p className="text-[14px] font-display text-foreground/90 mb-1 group-hover:text-violet transition-colors">
        {title}
      </p>
      <p className="text-[12px] text-muted">{desc}</p>
    </Link>
  );
}

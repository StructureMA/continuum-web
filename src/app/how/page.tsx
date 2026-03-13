import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "The first time you open continuum, it doesn't ask you to set up an account. It shows you something.",
};

export default function HowPage() {
  return (
    <>
      {/* ── Hero: The question resolves ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Depth layer — radial gradient that feels like looking into something */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(159,143,239,0.06)_0%,transparent_70%)]" />

        {/* Slow-drifting violet glow */}
        <div className="absolute inset-0 animate-drift">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet/[0.04] blur-[120px] animate-breathe" />
        </div>

        {/* Grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none animate-grain"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          {/* Terminal whisper */}
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase animate-resolve animate-iridescent mb-12">
            continuum // Initializing
          </p>

          {/* The question — resolves, not appears */}
          <h1 className="text-[clamp(2rem,6vw,4rem)] font-light tracking-tight leading-[1.1] animate-resolve delay-700">
            How will you be{" "}
            <span className="text-violet-light">remembered</span>
            <span className="text-violet">?</span>
          </h1>

          {/* The answer — quieter, later */}
          <p className="mt-8 text-foreground/40 text-[clamp(0.9rem,2vw,1.15rem)] font-light tracking-wide animate-resolve-subtle delay-2000">
            That&apos;s up to you.
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-scroll-hint delay-3000 animate-resolve-subtle">
          <svg
            width="20"
            height="30"
            viewBox="0 0 20 30"
            fill="none"
            className="text-foreground/20"
          >
            <rect
              x="1"
              y="1"
              width="18"
              height="28"
              rx="9"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="10" cy="10" r="2" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* ── The sequence ── */}
      <article className="relative">
        {/* Grain carries through */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none animate-grain"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-2xl px-6 pt-32 pb-32">
          {/* Section label */}
          <p className="text-[11px] text-violet/60 uppercase tracking-[0.3em] font-mono mb-24">
            The sequence
          </p>

          {/* ── Cinematic steps (1–3): shown, not told ── */}
          <div className="space-y-32">
            {/* Step 1 — The question */}
            <Moment number="01">
              <p className="text-[clamp(1.25rem,3vw,1.75rem)] font-light text-foreground/90 italic leading-relaxed">
                How will you be remembered?
              </p>
              <p className="text-foreground/30 text-[15px] mt-4">
                One question. Nothing else.
              </p>
            </Moment>

            {/* Step 2 — The interface is born */}
            <Moment number="02">
              <h3 className="text-[clamp(1.1rem,2.5vw,1.4rem)] font-light text-foreground/90 mb-6 leading-snug">
                Your interface is built — from you
              </h3>
              <p className="text-[15px] text-foreground/50 leading-relaxed">
                It looks through your life — your photos, your messages, the
                people who matter most. From what it finds, it builds an
                interface that belongs to you.
              </p>
              <p className="text-[15px] text-foreground/30 leading-relaxed mt-3">
                No two will ever look the same.
              </p>
            </Moment>
          </div>

          {/* ── Divider ── */}
          <div className="my-32 flex items-center gap-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet/20 to-transparent" />
          </div>

          {/* ── Explanatory steps (4–6): grounded, clear ── */}
          <div className="space-y-20">
            <Step number="4" title="Questions start arriving">
              <p>
                One question, at an unpredictable time. An hour to answer. If
                you miss it, it&apos;s gone.
              </p>
              <p>The best answers come when you&apos;re not prepared.</p>
            </Step>

            <Step number="5" title="Your archive builds">
              <p>
                Over time, what you&apos;ve shared becomes something. A record.
                A portrait. A storybook. A timeline you can navigate by era, by
                theme, by the people who mattered most.
              </p>
              <p className="text-foreground/40 italic">
                Some call it a legacy. What it&apos;s called doesn&apos;t
                matter — what you want to leave behind does.
              </p>
            </Step>

            <Step number="6" title="You stay in control">
              <p>
                You choose who sees what, how much, and when. You can change
                your mind at any time. Someone you trust holds the keys — but
                only when you say so.
              </p>
            </Step>
          </div>

          {/* ── The permission moment ── */}
          <div className="mt-32 relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-violet/[0.03] to-transparent pointer-events-none" />
            <div className="relative p-8 sm:p-10 rounded-2xl bg-surface/80 border border-white/[0.04] backdrop-blur-sm">
              <p className="text-[11px] text-violet/60 uppercase tracking-[0.3em] font-mono mb-8">
                The permission moment
              </p>
              <div className="space-y-5 text-[clamp(0.9rem,2vw,1.05rem)] text-foreground/60 leading-relaxed italic">
                <p>I&apos;m going to look through your life for a moment.</p>
                <p>The good parts. The ones worth keeping.</p>
                <p>
                  Everything else is yours — I&apos;ll leave it right where I
                  found it.
                </p>
                <p className="text-foreground/30 text-[14px] not-italic pt-2">
                  If there&apos;s anything you&apos;d rather keep separate, move
                  it to a private album before we begin. Just know — the more I
                  know about you, the better I can represent you.
                </p>
              </div>
            </div>
          </div>

          {/* ── Privacy architecture ── */}
          <div className="mt-32">
            <p className="text-[11px] text-violet/60 uppercase tracking-[0.3em] font-mono mb-10">
              Privacy architecture
            </p>

            <div className="space-y-6 text-[15px] text-foreground/50 leading-relaxed">
              <p>
                continuum uses Apple Foundation Models — Apple&apos;s on-device
                AI — to read and understand your data using your phone&apos;s
                own Neural Engine. Nothing is transmitted to our servers. We
                don&apos;t have access to your photos or messages. We never
                will.
              </p>

              <p className="text-foreground/70">
                This is not a promise. It is an architectural fact. It is
                physically impossible for us to see what the app sees, because
                the app never sends it anywhere.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                <div className="p-6 rounded-xl bg-elevated/30 border border-white/[0.04]">
                  <p className="text-[11px] text-violet/70 uppercase tracking-[0.2em] font-mono mb-3">
                    On your device
                  </p>
                  <p className="text-[13px] text-foreground/40 leading-relaxed">
                    Apple Foundation Models reads your photos, messages, and
                    notes. Learns who you are. Never leaves your phone.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-elevated/30 border border-white/[0.04]">
                  <p className="text-[11px] text-violet/70 uppercase tracking-[0.2em] font-mono mb-3">
                    In the cloud
                  </p>
                  <p className="text-[13px] text-foreground/40 leading-relaxed">
                    Claude generates questions drawn from your portrait. No
                    personal data is sent — only the shape of what we&apos;ve
                    learned, never the raw material.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

/* ── Cinematic moment — steps 1-3 ── */
function Moment({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative pl-16">
      <span className="absolute left-0 top-0 font-mono text-[13px] text-violet/30 tracking-wider">
        {number}
      </span>
      <div>{children}</div>
    </div>
  );
}

/* ── Explanatory step — steps 4-6 ── */
function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-6">
      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-violet/[0.06] border border-violet/15 flex items-center justify-center text-violet/60 text-[13px] font-mono mt-0.5">
        {number}
      </div>
      <div>
        <h3 className="text-[17px] text-foreground/80 font-medium mb-4">
          {title}
        </h3>
        <div className="space-y-3 text-[15px] text-foreground/50 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

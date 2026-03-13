import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "The most important page on this site. What Continuum looks at, what it leaves alone, and where your data lives.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-32">
      <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-light tracking-tight mb-4 leading-tight">
        Privacy
      </h1>
      <p className="text-muted text-[14px] mb-16">
        The most important page on this site.
      </p>

      <div className="space-y-20">
        {/* What Continuum looks at */}
        <section>
          <h2 className="text-[13px] text-violet uppercase tracking-widest mb-6">
            What Continuum looks at
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              Photos. Messages. Notes. The texture of your daily life.
            </p>
            <p>
              We&apos;re direct about this — we don&apos;t bury it or soften it. The more
              honestly you let us look, the more honestly we can build.
            </p>
          </div>
        </section>

        {/* What Continuum leaves alone */}
        <section>
          <h2 className="text-[13px] text-violet uppercase tracking-widest mb-6">
            What Continuum leaves alone
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              We&apos;re looking for who you are at your best. The moments worth
              keeping. Everything else — the things you&apos;d never want anyone to
              see — we leave right where we found it. We don&apos;t index it. We
              don&apos;t store it. We don&apos;t surface it.
            </p>
            <p className="text-foreground/50 italic">
              We don&apos;t name what we&apos;re not looking at. You&apos;ll understand.
            </p>
          </div>
        </section>

        {/* Where your data lives */}
        <section>
          <h2 className="text-[13px] text-violet uppercase tracking-widest mb-6">
            Where your data lives
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              On your device. Always.
            </p>
            <p>
              Continuum uses Apple Foundation Models — Apple&apos;s on-device AI — to
              read and understand your data using your phone&apos;s own Neural
              Engine. Nothing is transmitted to our servers. We don&apos;t have
              access to your photos or messages. We never will.
            </p>
            <p className="text-foreground/90 font-medium">
              This is not a promise. It is an architectural fact.
            </p>
            <p>
              It is physically impossible for us to see what the app sees,
              because the app never sends it anywhere.
            </p>
          </div>
        </section>

        {/* What Continuum is not */}
        <section>
          <h2 className="text-[13px] text-violet uppercase tracking-widest mb-6">
            What Continuum is not
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              Continuum is not an impersonation engine. It is not a ghost. It is
              not designed to simulate you after you are gone in a way that
              could be mistaken for the real you.
            </p>
            <p>
              What it builds is a record — honest, intentional, governed
              entirely by rules you set while you are alive. The people you
              choose can access what you chose to share. They are reading what
              you actually wrote. Hearing what you actually said. In the form
              you chose to leave it.
            </p>
          </div>
        </section>

        {/* AI transparency */}
        <section>
          <h2 className="text-[13px] text-violet uppercase tracking-widest mb-6">
            AI transparency
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>Continuum uses AI in two ways:</p>
            <div className="space-y-4 pl-5 border-l border-white/10">
              <p>
                <span className="text-foreground/90">Apple Foundation Models</span>{" "}
                reads your on-device data to understand who you are. This never
                leaves your device.
              </p>
              <p>
                <span className="text-foreground/90">Claude</span> (by Anthropic)
                generates questions drawn from your portrait. No personal data
                is sent to Claude — only the shape of what we&apos;ve learned, not
                the raw material itself.
              </p>
            </div>
            <p>
              Continuum does not use AI to simulate, replace, or impersonate
              you. It uses AI to help you say what you actually mean, and to
              make sure the people you love can hear it the way you meant it.
            </p>
          </div>
        </section>

        {/* The line */}
        <div className="pt-12 border-t border-white/5">
          <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-foreground/60 font-light leading-relaxed italic">
            Continuum does not own your story. It holds it.
          </p>
        </div>
      </div>
    </article>
  );
}

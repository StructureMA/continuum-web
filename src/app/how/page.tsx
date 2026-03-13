import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Plain language. Step by step. No jargon. Everything happens on your device.",
};

export default function HowPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-32">
      <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-light tracking-tight mb-16 leading-tight">
        How it works
      </h1>

      <div className="space-y-16">
        <Step number="1" title="You open the app for the first time">
          <p>
            One question. Nothing else.{" "}
            <span className="text-foreground/90 italic">
              How will you be remembered?
            </span>
          </p>
        </Step>

        <Step number="2" title="You give it permission to look">
          <p>
            The app reads your photos, messages, and notes — on your device,
            using Apple&apos;s on-device AI. Nothing leaves your phone. Ever.
          </p>
          <p>
            It uses what it finds to build something that looks and feels like
            you, not like everyone else.
          </p>
        </Step>

        <Step number="3" title="Questions start arriving">
          <p>
            One question, at an unpredictable time. An hour to answer. If you
            miss it, it&apos;s gone.
          </p>
          <p>
            That&apos;s intentional — the best answers come when you&apos;re not
            prepared.
          </p>
        </Step>

        <Step number="4" title="Your archive builds">
          <p>
            Over time, what you&apos;ve shared becomes something. A record. A
            portrait. A storybook. Something the people you love can hold when
            you can&apos;t be there.
          </p>
        </Step>

        <Step number="5" title="You decide who gets what">
          <p>
            You choose who can access your archive, how much they can see, and
            when. An executor — someone you trust — holds the keys. Nothing
            opens without their confirmation.
          </p>
        </Step>
      </div>

      {/* Permission moment */}
      <div className="mt-24 p-8 rounded-2xl bg-surface border border-white/5">
        <p className="text-[11px] text-violet uppercase tracking-widest mb-6">
          The permission moment
        </p>
        <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed italic">
          <p>I&apos;m going to look through your life for a moment.</p>
          <p>The good parts. The ones worth keeping.</p>
          <p>
            Everything else is yours — I&apos;ll leave it right where I found it.
          </p>
          <p className="text-foreground/50 text-[13px]">
            If there&apos;s anything you&apos;d rather keep separate, move it to a
            private album before we begin. Just know — the more I know about
            you, the better I can represent you.
          </p>
        </div>
      </div>

      {/* Privacy architecture */}
      <div className="mt-24">
        <h2 className="text-[13px] text-violet uppercase tracking-widest mb-8">
          Privacy architecture
        </h2>

        <div className="space-y-6 text-[15px] text-foreground/70 leading-relaxed">
          <p>
            Continuum uses Apple Foundation Models — Apple&apos;s on-device AI — to
            read and understand your data using your phone&apos;s own Neural Engine.
            Nothing is transmitted to our servers. We don&apos;t have access to your
            photos or messages. We never will.
          </p>

          <p>
            This is not a promise. It is an architectural fact. It is physically
            impossible for us to see what the app sees, because the app never
            sends it anywhere.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="p-5 rounded-xl bg-elevated/50 border border-white/5">
              <p className="text-[12px] text-violet mb-2 font-medium">
                On your device
              </p>
              <p className="text-[13px] text-foreground/50">
                Apple Foundation Models reads your photos, messages, and notes.
                Learns who you are. Never leaves your phone.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-elevated/50 border border-white/5">
              <p className="text-[12px] text-violet mb-2 font-medium">
                In the cloud
              </p>
              <p className="text-[13px] text-foreground/50">
                Claude generates questions drawn from your portrait. No personal
                data is sent — only the shape of what we&apos;ve learned, never the
                raw material.
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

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
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet/10 border border-violet/20 flex items-center justify-center text-violet text-[13px] font-medium mt-0.5">
        {number}
      </div>
      <div>
        <h3 className="text-[17px] text-foreground/90 font-medium mb-4">
          {title}
        </h3>
        <div className="space-y-3 text-[15px] text-foreground/70 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

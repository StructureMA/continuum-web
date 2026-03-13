import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The rules of the road. Plain language, no surprises.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-32">
      <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-light tracking-tight mb-4 leading-tight">
        Terms of Service
      </h1>
      <p className="text-muted text-[14px] mb-16">
        Last updated: March 13, 2026
      </p>

      <div className="space-y-16">
        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            What you&apos;re agreeing to
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              By using continuum, you agree to these terms. If you don&apos;t
              agree, don&apos;t use the app. We respect that.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            What continuum is
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              continuum is a personal record-building tool. It uses on-device
              AI to help you build something meaningful — a living record of
              who you are, in your own words.
            </p>
            <p>
              It is not a backup service, a social network, a messaging
              platform, or a medical or legal tool. Nothing in continuum
              constitutes legal, financial, or medical advice.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Your content
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              Everything you create in continuum belongs to you. Your answers,
              your time capsules, your archive — all of it. We don&apos;t claim
              ownership of anything you write, record, or share through the
              app.
            </p>
            <p>
              You are responsible for the content you create. Don&apos;t use
              continuum to store or transmit anything unlawful, harmful, or
              that violates the rights of others.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            On-device processing
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              continuum uses Apple Foundation Models to process your data
              locally on your device. This processing happens entirely on your
              phone. We do not have access to, and cannot retrieve, any data
              processed on your device.
            </p>
            <p>
              Because processing is local, the quality and availability of
              AI features depend on your device&apos;s capabilities and the
              version of iOS you are running.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Cloud services
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              The question engine uses Claude (by Anthropic) to generate
              questions. No personal data is sent to this service — only
              abstracted patterns derived from your on-device portrait. We do
              not store, log, or retain any data sent to or received from
              third-party AI services.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            The executor model
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              You may designate an executor — someone you trust to manage
              access to your archive. The executor cannot access your
              continuum while you are alive. The terms of access are set
              entirely by you.
            </p>
            <p>
              continuum is not a legal instrument. Designating an executor
              within the app does not constitute a legal will, trust, or
              power of attorney. Consult a legal professional for estate
              planning.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Availability
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              We aim to keep continuum available and reliable, but we
              can&apos;t guarantee uninterrupted access. We may update,
              modify, or temporarily suspend the service for maintenance or
              improvements.
            </p>
            <p>
              Because your data lives on your device, your content remains
              accessible to you even if our cloud services are temporarily
              unavailable.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Age requirements
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              You must be at least 13 years old to use continuum. If you are
              under 18, you should review these terms with a parent or
              guardian.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Limitation of liability
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              continuum is provided as-is. We do our best to build something
              reliable and honest, but we cannot guarantee that the service
              will be error-free or that AI-generated content will be
              perfectly accurate.
            </p>
            <p>
              To the fullest extent permitted by law, continuum and its
              creators shall not be liable for any indirect, incidental, or
              consequential damages arising from your use of the service.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Changes to these terms
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              We may update these terms as continuum evolves. If we make
              significant changes, we&apos;ll let you know through the app.
              Continued use after changes take effect means you accept the
              updated terms.
            </p>
          </div>
        </section>

        <div className="pt-12 border-t border-white/5">
          <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-foreground/60 font-light leading-relaxed italic">
            Your story. Your rules.
          </p>
        </div>
      </div>
    </article>
  );
}

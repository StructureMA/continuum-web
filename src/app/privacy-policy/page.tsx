import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "The full privacy policy. What we collect, what we don't, and why.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-32">
      <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-light tracking-tight mb-4 leading-tight">
        Privacy Policy
      </h1>
      <p className="text-muted text-[14px] mb-4">
        Last updated: March 13, 2026
      </p>
      <p className="text-muted text-[14px] mb-16">
        For the plain-language version, see{" "}
        <Link href="/privacy" className="text-violet hover:text-violet-light transition-colors">
          Privacy
        </Link>
        .
      </p>

      <div className="space-y-16">
        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Who we are
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              continuum is a personal record-building application. This policy
              describes how we handle your information when you use our app
              and website.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Data we do not collect
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              This is the most important section of this policy.
            </p>
            <p>
              continuum processes your photos, messages, and notes using Apple
              Foundation Models, which runs entirely on your device. This data
              is never transmitted to our servers. We do not have access to
              it. We cannot retrieve it. This is an architectural fact, not a
              policy choice.
            </p>
            <p>
              We do not collect or store:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/60">
              <li>Your photos, messages, or notes</li>
              <li>Your answers to questions</li>
              <li>Your time capsule contents</li>
              <li>Your archive or any content you create</li>
              <li>Biometric data</li>
              <li>Location data</li>
              <li>Contact lists</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Data we do collect
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              To operate the service, we collect minimal data:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/60">
              <li>
                <span className="text-foreground/70">Account identifiers</span>{" "}
                — an anonymous ID to manage your account
              </li>
              <li>
                <span className="text-foreground/70">Executor designations</span>{" "}
                — who you&apos;ve chosen as your executor (name and contact
                method only)
              </li>
              <li>
                <span className="text-foreground/70">App usage metadata</span>{" "}
                — crash reports, feature usage patterns (no content data)
              </li>
              <li>
                <span className="text-foreground/70">Question delivery data</span>{" "}
                — when questions were sent and whether they were answered
                (not the answers themselves)
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Third-party services
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              <span className="text-foreground/90">Apple Foundation Models</span>{" "}
              — processes your personal data on-device. Governed by Apple&apos;s
              privacy policy. No data leaves your device.
            </p>
            <p>
              <span className="text-foreground/90">Claude by Anthropic</span>{" "}
              — generates questions for the question engine. We send only
              abstracted, non-personal patterns — never raw personal data.
              Governed by Anthropic&apos;s usage policies.
            </p>
            <p>
              <span className="text-foreground/90">Cloudflare</span>{" "}
              — provides infrastructure services. Processes only the minimal
              data described above.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Data retention
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              Your content lives on your device and is retained for as long
              as you choose to keep it. If you delete the app, your on-device
              data is deleted with it.
            </p>
            <p>
              Minimal server-side data (account identifiers, executor
              designations) is retained until you request deletion or close
              your account.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Your rights
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/60">
              <li>Access the data we hold about you</li>
              <li>Request deletion of your account and associated data</li>
              <li>Export your on-device content at any time</li>
              <li>Withdraw consent for data processing</li>
              <li>Modify your executor and access settings at any time</li>
            </ul>
            <p>
              Since the vast majority of your data never leaves your device,
              you already have full control over it.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Children&apos;s privacy
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              continuum is not intended for children under 13. We do not
              knowingly collect data from children under 13. Content filters
              are enabled by default and cannot be fully disabled.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] text-violet uppercase tracking-widest mb-6">
            Changes to this policy
          </h2>
          <div className="space-y-4 text-[15px] text-foreground/70 leading-relaxed">
            <p>
              If we update this policy, we&apos;ll notify you through the app
              and update the date at the top of this page. The core
              commitment — your data stays on your device — is architectural
              and will not change.
            </p>
          </div>
        </section>

        <div className="pt-12 border-t border-white/5">
          <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-foreground/60 font-light leading-relaxed italic">
            continuum does not own your story. It holds it.
          </p>
        </div>
      </div>
    </article>
  );
}

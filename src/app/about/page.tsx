import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The person behind it",
  description: "Jonathan Lucia. Why Continuum exists.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-32">
      <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-light tracking-tight mb-16 leading-tight">
        The person behind it
      </h1>

      <div className="space-y-6 text-[15px] text-foreground/70 leading-relaxed">
        <p>
          My name is Jonathan Lucia, and I built Continuum because I watched
          what happens when someone is gone.
        </p>

        <p>
          I spent years working in HR and People Operations — the part of a
          company that deals with the human side of things. Onboarding,
          offboarding, the moments in between. And when someone left — really
          left — I watched the people around them try to hold onto something.
          Emails. Slack messages. A voicemail they hadn&apos;t deleted. Anything that
          sounded like the person they lost.
        </p>

        <p>
          It was never enough. It was never the right thing. The things that
          mattered most — the way someone talked, the advice they gave at
          exactly the right moment, the stories they told at dinner — those
          lived only in the memories of the people who heard them. And memory
          doesn&apos;t keep well.
        </p>

        <p>
          I kept thinking: what if there was a way to build something while
          you&apos;re still here? Not a memorial. Not a will. Not a social media
          profile frozen in time. Something alive. Something that sounds like
          you because it actually is you — your words, your voice, your
          answers to questions that mattered.
        </p>

        <p>
          So I built it.
        </p>

        <p>
          Continuum is not a startup in the way most people think of startups.
          I didn&apos;t build it because I saw a market opportunity in death tech.
          I built it because I wanted something honest to exist — something
          that helps people say what they mean while they can, and makes sure
          the people they love can hear it when they can&apos;t.
        </p>

        <p>
          I&apos;m based in Springfield, Massachusetts. This is not a Silicon Valley
          company. This is one person who cares about this problem more than
          anything else he&apos;s ever worked on.
        </p>

        <p>
          If you want to talk about it, I&apos;d like that.
        </p>

        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-foreground/90 font-medium mb-1">Jonathan Lucia</p>
          <a
            href="mailto:Jonmlucia@gmail.com"
            className="text-violet hover:text-violet-light transition-colors text-[14px]"
          >
            Jonmlucia@gmail.com
          </a>
          <div className="mt-3">
            <a
              href="https://www.linkedin.com/in/jonathan-lucia/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors text-[13px]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

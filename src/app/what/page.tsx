import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What is continuum",
  description:
    "A living record, not a memorial. Not a grief product. Not a ghost. A gift.",
};

export default function WhatPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-32">
      <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-light tracking-tight mb-16 leading-tight">
        What is continuum
      </h1>

      <div className="space-y-8 text-[15px] text-foreground/70 leading-relaxed">
        <p>
          continuum is a living record of who you are. Not who you present
          yourself as on social media. Not the version your resume tells. The
          real one — the one that shows up in the way you talk to your kids, the
          photos you take when no one asks you to, the things you believe
          strongly enough to say out loud.
        </p>

        <p>
          It is not a memorial. It is not built for people who are leaving — it
          is built for people who are living. The difference matters. A memorial
          is something other people make about you after you&apos;re gone. continuum
          is something you make yourself, while you&apos;re here, with full control
          over every word.
        </p>

        <div className="border-l-2 border-violet/30 pl-6 my-12">
          <h2 className="text-[13px] text-violet uppercase tracking-widest mb-5">
            What it is not
          </h2>
          <p>
            continuum is not a grief product. It is not a ghost. It will never
            try to simulate you, impersonate you, or create a version of you
            that could be mistaken for the real thing. What it builds is a record
            — honest, intentional, governed entirely by rules you set while you
            are alive.
          </p>
        </div>

        <p>
          It is for anyone who has people they love and things worth saying. A
          parent who wants their children to know who they really were. A friend
          who wants to leave something behind that matters. A person who
          understands that memory is fragile and wants to do something about it.
        </p>

        <h2 className="text-[13px] text-violet uppercase tracking-widest mt-16 mb-5">
          Why it was built
        </h2>

        <p>
          Because the tools we have for remembering people are terrible. Photo
          albums fade. Social media profiles get locked. The things someone
          actually said — the way they talked, the advice they gave, the stories
          they told — live only in the memories of the people who heard them. And
          memories are unreliable narrators.
        </p>

        <p>
          continuum was built because someone looked at that problem and decided
          to build something honest about it. Not a startup with a growth
          strategy. Not an AI company looking for a use case. A tool for people
          who care about being remembered accurately.
        </p>

        <h2 className="text-[13px] text-violet uppercase tracking-widest mt-16 mb-5">
          The question engine
        </h2>

        <p>
          One question arrives at an unpredictable time. You have one hour to
          answer. If you miss it, it&apos;s gone. That&apos;s intentional — the best
          answers come when you&apos;re not prepared. No streaks. No scores. No
          pressure to perform. Just a question, and however much honesty you can
          bring to it in the moment.
        </p>

        <h2 className="text-[13px] text-violet uppercase tracking-widest mt-16 mb-5">
          Time capsules
        </h2>

        <p>
          At 16, write to yourself at 28. At 28, it opens. Leave a message for
          your daughter on her wedding day. Record something for your best friend
          that they&apos;ll receive in five years. Time capsules are letters to the
          future — sealed, waiting, delivered exactly when you say.
        </p>

        <div className="mt-20 pt-12 border-t border-white/5">
          <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-foreground/60 font-light leading-relaxed italic">
            Not a grief product. Not a ghost. A gift.
          </p>
        </div>
      </div>
    </article>
  );
}

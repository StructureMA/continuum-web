import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The person behind it",
  description: "Jonathan Lucia. Why continuum exists.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-32">
      <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-light tracking-tight mb-16 leading-tight">
        The person behind it
      </h1>

      <div className="space-y-6 text-[15px] text-foreground/70 leading-relaxed">
        <p className="text-foreground/40 italic">
          Coming soon.
        </p>
      </div>
    </article>
  );
}

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-32">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <p className="text-foreground font-medium text-[15px] mb-3">
              continuum
            </p>
            <p className="text-muted text-[13px] leading-relaxed">
              A living record of who you are — built slowly, honestly, on your
              own terms.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="text-muted text-[11px] uppercase tracking-widest mb-4">
                Product
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/what" className="text-[13px] text-muted hover:text-foreground transition-colors">
                  What is continuum
                </Link>
                <Link href="/how" className="text-[13px] text-muted hover:text-foreground transition-colors">
                  How it works
                </Link>
              </div>
            </div>

            <div>
              <p className="text-muted text-[11px] uppercase tracking-widest mb-4">
                Trust
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/privacy" className="text-[13px] text-muted hover:text-foreground transition-colors">
                  Privacy
                </Link>
                <Link href="/privacy-policy" className="text-[13px] text-muted hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-[13px] text-muted hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
                <Link href="/about" className="text-[13px] text-muted hover:text-foreground transition-colors">
                  About
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-muted text-[12px]">
            &copy; {new Date().getFullYear()} continuum. All rights reserved.
          </p>
          <p className="text-muted/50 text-[12px] italic">
            continuum does not own your story. It holds it.
          </p>
        </div>
      </div>
    </footer>
  );
}

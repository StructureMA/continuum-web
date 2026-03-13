"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function SpinningLogo() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    function onScroll() {
      if (!imgRef.current) return;
      const scrollY = window.scrollY;
      const rotation = scrollY * 0.5;
      imgRef.current.style.transform = `rotate(${rotation}deg)`;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="mt-20 flex justify-center">
      <Image
        ref={imgRef}
        src="/logo.svg"
        alt="continuum"
        width={360}
        height={180}
        className="opacity-70 will-change-transform"
        style={{ clipPath: "inset(8% 15% 8% 15%)" }}
        priority
      />
    </div>
  );
}

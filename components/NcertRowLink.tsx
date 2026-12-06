"use client";
import { useRouter } from "next/navigation";

/** Invisible overlay: makes the NCERT Decoded row open its own page instead of the parent card's link. */
export function NcertRowLink() {
  const router = useRouter();
  const go = () => router.push("/ncert-decoded");
  return (
    <span
      role="link"
      tabIndex={0}
      aria-label="Open NCERT Decoded"
      className="absolute inset-0 z-10 cursor-pointer"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        go();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          go();
        }
      }}
    />
  );
}

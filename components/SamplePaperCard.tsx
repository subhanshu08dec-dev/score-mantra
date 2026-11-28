import type { Book } from "@/lib/catalog";
import { FileText } from "./icons";
import { BookCover, Pill } from "./ui";

export function SamplePaperCard({ paper }: { paper: Book }) {
  return (
    <article className="reveal flex h-full flex-col rounded-card border border-line bg-white/[0.02] p-3 sm:p-4">
      <div className="relative">
        <BookCover klass="Sample Papers" subject={paper.subject} tone={paper.tone} className="rounded-xl" />
      </div>
      <div className="mt-3 flex flex-1 flex-col px-1">
        <div className="flex min-h-[1.375rem] flex-wrap gap-1.5">
          <Pill tone={paper.tone}>{paper.subject}</Pill>
          {paper.comingSoon && <Pill tone="yellow">Coming soon</Pill>}
        </div>
        <h3 className="mt-2 line-clamp-2 min-h-[2.6em] overflow-hidden text-sm font-semibold leading-[1.3] sm:text-base">
          {paper.title}
        </h3>
        <p className="mt-1 text-xs text-faint">{paper.klass === "class-10" ? "Class 10" : "Class 12"} · Exam-pattern practice</p>
        <div className="mt-auto pt-3">
          <span className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-white/[0.03] text-xs font-semibold text-muted sm:text-sm">
            <FileText className="h-4 w-4" />
            Launching soon
          </span>
        </div>
      </div>
    </article>
  );
}

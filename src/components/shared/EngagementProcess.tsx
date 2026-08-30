import type { EngagementStage } from "@/types";
import { cn } from "@/lib/utils";

type EngagementProcessProps = {
  stages: EngagementStage[];
  className?: string;
  tone?: "default" | "ink";
};

export function EngagementProcess({
  stages,
  className,
  tone = "default",
}: EngagementProcessProps) {
  const isInk = tone === "ink";

  return (
    <ol
      className={cn(
        "relative border",
        isInk ? "border-ink-border" : "border-border",
        className,
      )}
    >
      {stages.map((stage, index) => (
        <li
          key={stage.number}
          className={cn(
            "grid gap-1 px-3.5 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-4 sm:py-2.5",
            index > 0 && (isInk ? "border-t border-ink-border" : "border-t border-border"),
          )}
        >
          <div className="flex items-baseline gap-2.5 sm:col-span-4 lg:col-span-3">
            <span
              className={cn(
                "section-number shrink-0",
                isInk && "section-number-ink",
              )}
            >
              {stage.number}
            </span>
            <h3
              className={cn(
                "font-serif text-lg sm:text-[1.25rem]",
                isInk ? "text-ink-foreground" : "text-foreground",
              )}
            >
              {stage.title}
            </h3>
          </div>
          <p
            className={cn(
              "max-w-xl text-[0.9375rem] leading-snug sm:col-span-8 sm:text-[0.975rem] lg:col-span-7 lg:col-start-5",
              isInk ? "text-ink-muted" : "text-foreground-muted",
            )}
          >
            {stage.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

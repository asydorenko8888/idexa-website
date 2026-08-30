import type { MethodologyLevel as MethodologyLevelType } from "@/types";
import { cn } from "@/lib/utils";

type MethodologyLevelProps = {
  level: MethodologyLevelType;
  className?: string;
  tone?: "default" | "ink";
};

export function MethodologyLevel({
  level,
  className,
  tone = "default",
}: MethodologyLevelProps) {
  const isInk = tone === "ink";

  return (
    <article
      className={cn(
        "group relative flex flex-col px-3.5 py-3 sm:px-4 sm:py-3.5 lg:px-4",
        className,
      )}
    >
      <div className="flex items-baseline gap-3">
        <span
          className={cn(
            "font-sans text-xs tracking-[0.2em]",
            isInk ? "text-ink-muted" : "text-foreground-subtle",
          )}
        >
          {level.number}
        </span>
        <span
          className={cn("h-px flex-1", isInk ? "bg-ink-border" : "bg-border")}
          aria-hidden
        />
      </div>

      <h3
        className={cn(
          "mt-2.5 font-serif text-lg leading-snug sm:text-[1.15rem]",
          isInk ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {level.title}
      </h3>

      <p
        className={cn(
          "mt-2 flex-1 text-sm leading-snug",
          isInk ? "text-ink-muted" : "text-foreground-muted",
        )}
      >
        {level.description}
      </p>
    </article>
  );
}

type MethodologyFrameworkProps = {
  levels: MethodologyLevelType[];
  tone?: "default" | "ink";
  className?: string;
};

/**
 * Distinctive four-level MSOL framework — shared outer structure with
 * fine internal rules. Not SaaS cards.
 */
export function MethodologyFramework({
  levels,
  tone = "ink",
  className,
}: MethodologyFrameworkProps) {
  const isInk = tone === "ink";
  const line = isInk ? "border-ink-border" : "border-border";

  return (
    <div className={cn("border", line, className)}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4">
        {levels.map((level, index) => (
          <MethodologyLevel
            key={level.number}
            level={level}
            tone={tone}
            className={cn(
              line,
              // Mobile: stack with top borders after first
              index > 0 && "border-t",
              // Tablet 2×2
              "sm:border-t-0",
              index >= 2 && "sm:border-t",
              index % 2 === 1 && "sm:border-l",
              // Desktop single row
              "lg:border-t-0",
              index > 0 && "lg:border-l",
            )}
          />
        ))}
      </div>
    </div>
  );
}

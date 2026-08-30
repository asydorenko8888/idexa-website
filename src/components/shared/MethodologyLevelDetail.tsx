import type { MethodologyLevel } from "@/types";
import { cn } from "@/lib/utils";

type MethodologyLevelDetailProps = {
  level: MethodologyLevel;
  className?: string;
  tone?: "default" | "ink";
};

export function MethodologyLevelDetail({
  level,
  className,
  tone = "default",
}: MethodologyLevelDetailProps) {
  const isInk = tone === "ink";

  return (
    <article
      className={cn(
        "border-t py-5 first:border-t-0 first:pt-0 sm:py-6",
        isInk ? "border-ink-border" : "border-border",
        className,
      )}
    >
      <div className="flex items-baseline gap-3">
        <span
          className={cn(
            "section-number",
            isInk && "section-number-ink",
          )}
        >
          {level.number}
        </span>
        <span
          className={cn(
            "h-px flex-1",
            isInk ? "bg-ink-border" : "bg-border-strong",
          )}
          aria-hidden
        />
      </div>

      <h3
        className={cn(
          "mt-3 font-serif text-xl leading-snug sm:text-[1.35rem]",
          isInk ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {level.title}
      </h3>

      <p
        className={cn(
          "mt-2.5 max-w-3xl text-[0.975rem] leading-snug sm:text-base",
          isInk ? "text-ink-muted" : "text-foreground-muted",
        )}
      >
        {level.description}
      </p>

      {level.focus && level.focus.length > 0 ? (
        <div className="mt-4">
          <p
            className={cn(
              "text-xs font-medium uppercase tracking-[0.14em]",
              isInk ? "text-ink-muted" : "text-foreground-subtle",
            )}
          >
            Focus
          </p>
          <ul className="mt-2.5 space-y-0 border-t border-border sm:max-w-xl">
            {level.focus.map((item) => (
              <li
                key={item}
                className={cn(
                  "flex gap-3 border-b py-2 text-sm leading-snug",
                  isInk
                    ? "border-ink-border text-ink-muted"
                    : "border-border text-foreground-muted",
                )}
              >
                <span
                  className={cn(
                    "mt-2 h-px w-3 shrink-0",
                    isInk ? "bg-ink-border" : "bg-border-strong",
                  )}
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}

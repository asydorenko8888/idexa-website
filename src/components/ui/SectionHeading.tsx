import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  number?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
  id?: string;
  tone?: "default" | "ink";
};

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Tag = "h2",
  id,
  tone = "default",
}: SectionHeadingProps) {
  const isInk = tone === "ink";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {(number || eyebrow) && (
        <div
          className={cn(
            "mb-2 flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          {number ? (
            <span
              className={cn(
                "section-number shrink-0",
                isInk && "section-number-ink",
              )}
            >
              {number}
            </span>
          ) : null}
          {number ? (
            <span
              className={cn(
                "h-px w-7 shrink-0",
                isInk ? "bg-ink-border" : "bg-border-strong",
              )}
              aria-hidden
            />
          ) : null}
          {eyebrow ? (
            <p
              className={cn(
                "text-xs font-medium uppercase tracking-[0.18em]",
                isInk ? "text-ink-muted" : "text-foreground-subtle",
              )}
            >
              {eyebrow}
            </p>
          ) : null}
        </div>
      )}
      <Tag
        id={id}
        className={cn(
          "font-serif text-[1.4rem] leading-snug text-balance sm:text-[1.6rem] lg:text-[1.75rem]",
          isInk && "text-ink-foreground",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            "mt-2 text-[0.975rem] leading-snug sm:text-base sm:leading-snug",
            isInk ? "text-ink-muted" : "text-foreground-muted",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

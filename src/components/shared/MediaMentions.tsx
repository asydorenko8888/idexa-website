import { mediaMentions } from "@/data/company";
import { cn } from "@/lib/utils";

type MediaMentionsProps = {
  className?: string;
  id?: string;
};

export function MediaMentions({ className, id }: MediaMentionsProps) {
  return (
    <div className={cn(className)}>
      <div className="flex items-center gap-3">
        <span className="section-number">08</span>
        <span className="h-px w-7 bg-border-strong" aria-hidden />
        <p
          id={id}
          className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle"
        >
          As Featured In
        </p>
      </div>
      <ul className="mt-3.5 grid gap-0 border border-border sm:grid-cols-2">
        {mediaMentions.map((name, index) => (
          <li
            key={name}
            className={cn(
              "flex items-center px-4 py-3.5",
              index > 0 && "border-t border-border sm:border-t-0 sm:border-l",
            )}
          >
            <span className="font-serif text-lg tracking-tight text-foreground sm:text-xl">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

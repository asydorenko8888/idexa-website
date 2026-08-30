import { cn } from "@/lib/utils";

type LegalSectionProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function LegalSection({ title, children, className }: LegalSectionProps) {
  return (
    <section className={cn("border-t border-border py-5 sm:py-6", className)}>
      <h2 className="font-serif text-xl leading-snug text-foreground sm:text-[1.35rem]">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[0.9375rem] leading-relaxed text-foreground-muted sm:text-base">
        {children}
      </div>
    </section>
  );
}

type LegalListProps = {
  items: string[];
};

export function LegalList({ items }: LegalListProps) {
  return (
    <ul className="space-y-0 border-t border-border">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 border-b border-border py-2.5 leading-snug"
        >
          <span
            className="mt-2 h-px w-3.5 shrink-0 bg-border-strong"
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

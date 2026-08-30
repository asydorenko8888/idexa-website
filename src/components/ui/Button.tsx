import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-background-elevated hover:bg-accent-hover px-6 py-3 text-sm font-medium tracking-wide",
  secondary:
    "border border-border-strong text-foreground hover:border-accent hover:bg-background-elevated px-6 py-3 text-sm font-medium tracking-wide",
  ghost:
    "text-foreground-muted hover:text-foreground px-0 py-2 text-sm font-medium",
  link: "text-accent hover:text-accent-hover inline-flex items-center gap-2 text-sm font-medium tracking-wide underline-offset-4 hover:underline",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external = false,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center transition-colors duration-200",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

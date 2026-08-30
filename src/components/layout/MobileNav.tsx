"use client";

import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { Container } from "@/components/layout/Container";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="border-t border-border bg-background lg:hidden"
    >
      <Container className="flex flex-col gap-1 py-6">
        <nav aria-label="Mobile primary" className="flex flex-col">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="border-b border-border/70 py-3.5 text-base text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="pt-6">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center bg-accent px-6 py-3 text-sm font-medium tracking-wide text-background-elevated transition-colors hover:bg-accent-hover"
          >
            Book a Consultation
          </Link>
        </div>
      </Container>
    </div>
  );
}

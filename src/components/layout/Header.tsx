"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { company } from "@/data/company";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background transition-colors duration-200",
        scrolled || open ? "border-border" : "border-border/60",
      )}
    >
      <Container className="flex h-[3.75rem] items-center justify-between lg:h-16">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-foreground sm:text-[1.35rem]"
          onClick={() => setOpen(false)}
        >
          {company.brandName}
        </Link>

        <nav
          className="hidden items-center gap-6 xl:gap-7 lg:flex"
          aria-label="Primary"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.8125rem] tracking-wide text-foreground-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Button href="/contact" className="!py-2.5 !text-[0.8125rem]">
            Book a Consultation
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close" : "Menu"}</span>
          <span className="relative block h-3.5 w-5" aria-hidden>
            <span
              className={cn(
                "absolute left-0 top-0 block h-px w-full bg-foreground transition-transform duration-200",
                open && "top-1.5 rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1.5 block h-px w-full bg-foreground transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-3 block h-px w-full bg-foreground transition-transform duration-200",
                open && "top-1.5 -rotate-45",
              )}
            />
          </span>
        </button>
      </Container>

      <MobileNav open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

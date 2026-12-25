import Link from "next/link";
import { company } from "@/data/company";
import { footerNav, legalNav } from "@/data/navigation";
import { Container } from "@/components/layout/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-ink text-ink-foreground">
      <Container className="py-7 lg:py-8">
        <div className="grid gap-7 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-serif text-2xl tracking-tight text-ink-foreground"
            >
              {company.brandName}
            </Link>
            <p className="mt-2.5 max-w-sm text-sm leading-snug text-ink-muted">
              {company.positioning}
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              {company.locationShort}
            </p>
            <a
              href={`mailto:${company.email}`}
              className="mt-1.5 inline-block text-sm text-ink-foreground transition-opacity hover:opacity-80"
            >
              {company.email}
            </a>
          </div>

          {/* Mobile/tablet: Navigate + Legal side by side; desktop: join 12-col grid */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5 sm:gap-x-8 lg:contents">
            <div className="min-w-0 lg:col-span-4 lg:col-start-7">
              <p className="section-number section-number-ink">Navigate</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:gap-x-6">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="section-number section-number-ink">Legal</p>
              <ul className="mt-3 space-y-2">
                {legalNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1.5 border-t border-ink-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            © {year} {company.legalName} · Website by{" "}
            <a
              href="https://professorwebstudio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink-foreground"
            >
              Professor Web Studio
            </a>
          </p>
          <p className="text-xs text-ink-muted/80">
            Methodology of System-Wide Organizational Leadership (MSOL)
          </p>
        </div>
      </Container>
    </footer>
  );
}

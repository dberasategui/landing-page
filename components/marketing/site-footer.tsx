import Link from "next/link";
import type { SiteContent } from "@/lib/site";

export function SiteFooter({
  brand,
  footer,
}: Pick<SiteContent, "brand" | "footer">) {
  const year = new Date().getFullYear();
  const legal = footer.legal.replace("{year}", String(year));

  return (
    <footer className="border-border bg-muted/30 border-t">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg text-sm font-bold">
                N
              </span>
              <span>{brand.name}</span>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              {footer.tagline}
            </p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="text-foreground mb-3 text-sm font-semibold">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-muted-foreground mt-10 text-xs">{legal}</p>
      </div>
    </footer>
  );
}

import type { SiteContent } from "@/lib/site";

export function LogoStrip({
  title,
  logos,
}: Pick<SiteContent["logoStrip"], "title" | "logos">) {
  return (
    <div className="border-border border-y bg-muted/20 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-muted-foreground mb-6 text-center text-xs font-semibold tracking-[0.2em] uppercase">
          {title}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-90">
          {logos.map((name) => (
            <span
              key={name}
              className="text-muted-foreground font-semibold tracking-tight"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

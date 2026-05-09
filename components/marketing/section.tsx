import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-16 md:py-24 lg:py-28", className)}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={cn(
        "mx-auto mb-12 max-w-3xl space-y-4 md:mb-16",
        align === "center" && "text-center",
      )}
    >
      {eyebrow ? (
        <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

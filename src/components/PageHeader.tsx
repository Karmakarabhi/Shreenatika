import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Title and introduction at the top of the inner pages. */
export function PageHeader({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-6xl px-gutter pb-12 pt-36 text-primary md:pb-20 md:pt-44",
        className,
      )}
    >
      <h1 className="display-serif text-[48px] sm:text-[72px]">{title}</h1>
      <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-foreground in-[.bg-stage]:text-ivory/85">
        {children}
      </p>
    </div>
  );
}

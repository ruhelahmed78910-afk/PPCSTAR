import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      {eyebrow && (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-4",
            light ? "text-blue-light" : "text-blue"
          )}
        >
          <span className={cn("w-5 h-px", light ? "bg-blue-light" : "bg-blue")} />
          {eyebrow}
          <span className={cn("w-5 h-px", light ? "bg-blue-light" : "bg-blue")} />
        </p>
      )}
      <h2
        className={cn(
          "font-extrabold tracking-tight leading-tight",
          "text-3xl sm:text-4xl lg:text-5xl",
          light ? "text-white" : "text-navy"
        )}
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      {subheading && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-muted-light" : "text-muted"
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}

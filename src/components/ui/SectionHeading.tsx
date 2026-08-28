import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  title,
  highlight,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      <h2
        className={cn(
          "font-serif text-3xl md:text-4xl font-bold tracking-wide",
          light ? "text-white" : "text-navy"
        )}
      >
        {title}{" "}
        {highlight && <span className="text-gold">{highlight}</span>}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed",
            align === "center" && "mx-auto",
            light ? "text-white/70" : "text-navy/70"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

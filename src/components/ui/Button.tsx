import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "gold" | "outline" | "dark";
  className?: string;
  showArrow?: boolean;
};

export function Button({
  children,
  href,
  variant = "gold",
  className,
  showArrow = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200";
  const variants = {
    gold: "bg-gold text-navy hover:bg-gold-light",
    outline: "border border-gold text-gold hover:bg-gold hover:text-navy",
    dark: "bg-navy text-white hover:bg-navy-dark",
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {showArrow && <ArrowRight className="h-4 w-4" />}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
      {showArrow && <ArrowRight className="h-4 w-4" />}
    </button>
  );
}

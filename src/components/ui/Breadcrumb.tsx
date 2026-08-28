import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type BreadcrumbProps = {
  home: string;
  current: string;
};

export function Breadcrumb({ home, current }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-white/70">
      <Link href="/" className="hover:text-gold transition-colors">
        {home}
      </Link>
      <ChevronRight className="h-3 w-3" />
      <span className="text-gold">{current}</span>
    </nav>
  );
}

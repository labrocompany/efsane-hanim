import Image from "next/image";
import { cn } from "@/lib/utils";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

type PageHeroProps = {
  image: string;
  breadcrumbHome?: string;
  breadcrumbCurrent?: string;
  label?: string;
  title: React.ReactNode;
  subtitle?: string;
  description?: string;
  consultantImage?: string;
  consultantName?: string;
  consultantTitle?: string;
  features?: { icon: React.ReactNode; label: string }[];
  children?: React.ReactNode;
  className?: string;
};

export function PageHero({
  image,
  breadcrumbHome,
  breadcrumbCurrent,
  label,
  title,
  subtitle,
  description,
  consultantImage,
  consultantName,
  consultantTitle,
  features,
  children,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative bg-navy overflow-hidden", className)}>
      <div className="absolute inset-0">
        <Image src={image} alt="" fill className="object-cover opacity-30" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        {breadcrumbHome && breadcrumbCurrent && (
          <div className="mb-6">
            <Breadcrumb home={breadcrumbHome} current={breadcrumbCurrent} />
          </div>
        )}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            {label && (
              <p className="text-gold text-sm font-medium tracking-wider mb-4">{label}</p>
            )}
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              {title}
            </h1>
            {subtitle && (
              <p className="text-gold text-lg font-medium mb-4">{subtitle}</p>
            )}
            {description && (
              <p className="text-white/70 text-base leading-relaxed mb-6 max-w-lg">
                {description}
              </p>
            )}
            {features && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {features.map((f, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-2">
                    <div className="text-gold">{f.icon}</div>
                    <span className="text-xs text-white/70">{f.label}</span>
                  </div>
                ))}
              </div>
            )}
            {children}
          </div>
          {consultantImage && (
            <div className="relative hidden lg:block">
              <div className="relative h-[500px] w-full">
                <Image
                  src={consultantImage}
                  alt={consultantName || ""}
                  fill
                  className="object-cover object-top"
                />
              </div>
              {consultantName && (
                <div className="absolute bottom-8 right-0 bg-navy/90 border border-gold/30 px-6 py-4">
                  <p className="text-gold font-serif text-lg italic">{consultantName}</p>
                  <p className="text-white/70 text-sm">{consultantTitle}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

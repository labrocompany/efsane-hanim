type StatsBarProps = {
  stats: { value: string; label: string; icon?: React.ReactNode }[];
  dark?: boolean;
};

export function StatsBar({ stats, dark = true }: StatsBarProps) {
  return (
    <section className={dark ? "bg-navy py-12" : "bg-white py-12 border-y border-cream-dark"}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              {stat.icon && (
                <div className="flex justify-center mb-3 text-gold">{stat.icon}</div>
              )}
              <p className={`font-serif text-3xl md:text-4xl font-bold ${dark ? "text-gold" : "text-navy"}`}>
                {stat.value}
              </p>
              <p className={`text-sm mt-1 ${dark ? "text-white/60" : "text-navy/60"}`}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

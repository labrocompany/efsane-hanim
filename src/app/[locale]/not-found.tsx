import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-navy px-4 text-center">
      <h1 className="font-serif text-6xl font-bold text-gold">404</h1>
      <p className="mt-4 text-white/70">Sayfa bulunamadı</p>
      <Link
        href="/"
        className="mt-8 border border-gold px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-navy"
      >
        Ana Sayfaya Dön
      </Link>
    </section>
  );
}

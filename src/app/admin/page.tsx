"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminGuard, useAdminAuth } from "@/lib/adminAuth";

function DashboardContent() {
  const { logout, user } = useAdminAuth();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.replace("/admin/login");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-navy text-2xl font-bold">Yönetim Paneli</h1>
          <p className="text-navy/50 text-sm mt-1">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs font-semibold text-navy/60 border border-cream-dark px-4 py-2 hover:border-gold hover:text-navy transition-colors"
        >
          Çıkış Yap
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Link
          href="/admin/blog"
          className="block bg-white border border-cream-dark p-6 hover:border-gold transition-colors"
        >
          <h2 className="text-navy font-semibold text-lg mb-2">Blog Yönetimi</h2>
          <p className="text-navy/60 text-sm">Blog yazılarını ekle, düzenle veya sil.</p>
        </Link>

        <Link
          href="/admin/iletisim"
          className="block bg-white border border-cream-dark p-6 hover:border-gold transition-colors"
        >
          <h2 className="text-navy font-semibold text-lg mb-2">İletişim Yönetimi</h2>
          <p className="text-navy/60 text-sm">Gelen mesajları ve iletişim bilgilerini yönet.</p>
        </Link>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <AdminGuard>
      <DashboardContent />
    </AdminGuard>
  );
}

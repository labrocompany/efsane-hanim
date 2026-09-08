"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AdminGuard, useAdminAuth } from "@/lib/adminAuth";
import {
  createBlogPost,
  deleteBlogPost,
  fetchBlogPosts,
  updateBlogPost,
} from "@/lib/blogPosts";
import type { BlogPost } from "@/lib/types";

type FormState = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl: string;
};

const emptyForm: FormState = {
  title: "",
  excerpt: "",
  content: "",
  category: "",
  imageUrl: "",
};

function BlogManager() {
  const { user } = useAdminAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function refreshPosts() {
    const data = await fetchBlogPosts();
    setPosts(data);
  }

  useEffect(() => {
    fetchBlogPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  function startCreate() {
    setEditingId("new");
    setForm(emptyForm);
    setError("");
  }

  function startEdit(post: BlogPost) {
    setEditingId(post.id);
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      imageUrl: post.imageUrl ?? "",
    });
    setError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setError("");
    try {
      const input = {
        title: form.title,
        excerpt: form.excerpt,
        content: form.content,
        category: form.category,
        imageUrl: form.imageUrl || undefined,
      };
      if (editingId && editingId !== "new") {
        await updateBlogPost(editingId, user.uid, input);
      } else {
        await createBlogPost(user.uid, input);
      }
      cancelEdit();
      await refreshPosts();
    } catch {
      setError("Kaydedilirken bir hata oluştu.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu yazıyı silmek istediğinize emin misiniz?")) return;
    await deleteBlogPost(id);
    await refreshPosts();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link href="/admin" className="text-xs text-navy/50 hover:text-gold">
            ← Panele Dön
          </Link>
          <h1 className="text-navy text-2xl font-bold mt-2">Blog Yönetimi</h1>
        </div>
        {editingId === null && (
          <button
            onClick={startCreate}
            className="bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy-dark transition-colors"
          >
            Yeni Yazı
          </button>
        )}
      </div>

      {editingId !== null && (
        <form onSubmit={handleSubmit} className="bg-white border border-cream-dark p-6 mb-10 space-y-4">
          <input
            type="text"
            required
            placeholder="Başlık"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
          />
          <input
            type="text"
            required
            placeholder="Kategori"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
          />
          <input
            type="url"
            placeholder="Görsel URL (opsiyonel)"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
          />
          <textarea
            required
            placeholder="Özet"
            rows={2}
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
          />
          <textarea
            required
            placeholder="İçerik"
            rows={8}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
          />
          {error && <p className="text-red-600 text-xs">{error}</p>}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy-dark transition-colors disabled:opacity-60"
            >
              {saving ? "Kaydediliyor..." : "Kaydet"}
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="text-sm font-semibold text-navy/60 px-5 py-2.5 border border-cream-dark hover:border-gold transition-colors"
            >
              Vazgeç
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-navy/50 text-sm">Yükleniyor...</p>
      ) : posts.length === 0 ? (
        <p className="text-navy/50 text-sm">Henüz blog yazısı yok.</p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex items-center justify-between bg-white border border-cream-dark p-4"
            >
              <div>
                <p className="text-navy font-semibold text-sm">{post.title}</p>
                <p className="text-navy/40 text-xs mt-1">{post.category}</p>
              </div>
              <div className="flex gap-3 shrink-0">
                <button
                  onClick={() => startEdit(post)}
                  className="text-xs font-semibold text-navy/60 hover:text-gold"
                >
                  Düzenle
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="text-xs font-semibold text-red-600 hover:text-red-800"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminBlogPage() {
  return (
    <AdminGuard>
      <BlogManager />
    </AdminGuard>
  );
}

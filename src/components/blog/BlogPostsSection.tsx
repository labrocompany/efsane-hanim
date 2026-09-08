"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { fetchBlogPosts } from "@/lib/blogPosts";
import type { BlogPost } from "@/lib/types";
import { images } from "@/lib/images";

export function BlogPostsSection() {
  const common = useTranslations("common");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBlogPosts()
      .then(setPosts)
      .catch((err) => setError(String(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-navy/40 text-sm">Yükleniyor...</p>;
  }

  if (error) {
    return <p className="text-red-600 text-sm">{error}</p>;
  }

  if (posts.length === 0) {
    return <p className="text-navy/40 text-sm">Henüz blog yazısı bulunmuyor.</p>;
  }

  return (
    <div className="grid sm:grid-cols-2 gap-6">
      {posts.map((post) => (
        <article
          key={post.id}
          className="bg-white border border-cream-dark overflow-hidden group hover:shadow-lg transition-shadow"
        >
          <div className="relative h-48 overflow-hidden">
            <Image
              src={post.imageUrl || images.heroIstanbul}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute top-3 left-3 bg-navy text-gold text-xs font-semibold px-3 py-1">
              {post.category}
            </span>
          </div>
          <div className="p-5">
            <p className="text-navy/40 text-xs mb-2">
              {new Date(post.createdAt).toLocaleDateString("tr-TR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h3 className="text-navy font-semibold text-sm mb-2 leading-snug">{post.title}</h3>
            <p className="text-navy/60 text-xs leading-relaxed mb-3">{post.excerpt}</p>
            <span className="text-gold text-xs font-semibold flex items-center gap-1">
              {common("readMore")}
              <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

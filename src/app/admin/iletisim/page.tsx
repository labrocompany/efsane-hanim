"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AdminGuard } from "@/lib/adminAuth";
import {
  deleteContactMessage,
  fetchContactMessages,
  setContactMessageRead,
} from "@/lib/contactMessages";
import { fetchContactSettings, saveContactSettings } from "@/lib/contactSettings";
import type { ContactMessage, ContactSettings } from "@/lib/types";

const emptySettings: ContactSettings = {
  phone: "",
  email: "",
  address: "",
  officeDescription: "",
  mapQuery: "",
};

function MessagesPanel() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    const data = await fetchContactMessages();
    setMessages(data);
  }

  useEffect(() => {
    fetchContactMessages().then((data) => {
      setMessages(data);
      setLoading(false);
    });
  }, []);

  async function toggleRead(message: ContactMessage) {
    await setContactMessageRead(message.id, !message.read);
    await refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    await deleteContactMessage(id);
    await refresh();
  }

  if (loading) return <p className="text-navy/50 text-sm">Yükleniyor...</p>;
  if (messages.length === 0) return <p className="text-navy/50 text-sm">Henüz mesaj yok.</p>;

  return (
    <div className="space-y-3">
      {messages.map((message) => (
        <div key={message.id} className="bg-white border border-cream-dark p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-navy font-semibold text-sm">
                {message.fullName}{" "}
                {!message.read && (
                  <span className="ml-2 bg-gold text-navy text-[10px] px-2 py-0.5 font-bold">
                    YENİ
                  </span>
                )}
              </p>
              <p className="text-navy/50 text-xs mt-1">{message.email}</p>
              {message.phone && <p className="text-navy/50 text-xs">{message.phone}</p>}
            </div>
            <div className="flex gap-3 shrink-0">
              <button
                onClick={() => toggleRead(message)}
                className="text-xs font-semibold text-navy/60 hover:text-gold"
              >
                {message.read ? "Okunmadı Yap" : "Okundu Yap"}
              </button>
              <button
                onClick={() => handleDelete(message.id)}
                className="text-xs font-semibold text-red-600 hover:text-red-800"
              >
                Sil
              </button>
            </div>
          </div>
          <p className="text-navy/70 text-sm mt-3">{message.message}</p>
        </div>
      ))}
    </div>
  );
}

function SettingsPanel() {
  const [settings, setSettings] = useState<ContactSettings>(emptySettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchContactSettings().then((data) => {
      if (data) setSettings(data);
      setLoading(false);
    });
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    await saveContactSettings(settings);
    setSaving(false);
    setSaved(true);
  }

  if (loading) return <p className="text-navy/50 text-sm">Yükleniyor...</p>;

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-cream-dark p-6 space-y-4 max-w-lg">
      <input
        type="text"
        required
        placeholder="Telefon"
        value={settings.phone}
        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
        className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
      />
      <input
        type="email"
        required
        placeholder="E-posta"
        value={settings.email}
        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
        className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
      />
      <input
        type="text"
        required
        placeholder="Adres"
        value={settings.address}
        onChange={(e) => setSettings({ ...settings, address: e.target.value })}
        className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
      />
      <textarea
        required
        placeholder="Ofis Açıklaması"
        rows={3}
        value={settings.officeDescription}
        onChange={(e) => setSettings({ ...settings, officeDescription: e.target.value })}
        className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
      />
      <input
        type="text"
        required
        placeholder="Harita Arama Sorgusu (örn. Maslak Istanbul)"
        value={settings.mapQuery}
        onChange={(e) => setSettings({ ...settings, mapQuery: e.target.value })}
        className="w-full bg-cream border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
      />
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Kaydediliyor..." : "Kaydet"}
        </button>
        {saved && <span className="text-xs text-green-700 font-semibold">Kaydedildi</span>}
      </div>
    </form>
  );
}

function ContactManager() {
  const [tab, setTab] = useState<"messages" | "settings">("messages");

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <Link href="/admin" className="text-xs text-navy/50 hover:text-gold">
        ← Panele Dön
      </Link>
      <h1 className="text-navy text-2xl font-bold mt-2 mb-8">İletişim Yönetimi</h1>

      <div className="flex gap-6 border-b border-cream-dark mb-8">
        <button
          onClick={() => setTab("messages")}
          className={`text-sm font-semibold pb-3 ${
            tab === "messages" ? "text-navy border-b-2 border-gold" : "text-navy/40"
          }`}
        >
          Mesajlar
        </button>
        <button
          onClick={() => setTab("settings")}
          className={`text-sm font-semibold pb-3 ${
            tab === "settings" ? "text-navy border-b-2 border-gold" : "text-navy/40"
          }`}
        >
          İletişim Bilgileri
        </button>
      </div>

      {tab === "messages" ? <MessagesPanel /> : <SettingsPanel />}
    </div>
  );
}

export default function AdminContactPage() {
  return (
    <AdminGuard>
      <ContactManager />
    </AdminGuard>
  );
}

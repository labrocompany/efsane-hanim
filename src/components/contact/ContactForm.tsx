"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Mail, Phone, User } from "lucide-react";
import { submitContactMessage } from "@/lib/contactMessages";

export function ContactForm() {
  const t = useTranslations("contact");
  const common = useTranslations("common");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interestArea, setInterestArea] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    try {
      await submitContactMessage({ fullName, email, phone, interestArea, message });
      setFullName("");
      setEmail("");
      setPhone("");
      setInterestArea("");
      setMessage("");
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
        <input
          type="text"
          required
          placeholder={t("fullName")}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full bg-white border border-cream-dark pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold"
        />
      </div>
      <div className="relative">
        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
        <input
          type="email"
          required
          placeholder={t("emailAddress")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white border border-cream-dark pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold"
        />
      </div>
      <div className="relative">
        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
        <input
          type="tel"
          placeholder={t("phoneNumber")}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full bg-white border border-cream-dark pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold"
        />
      </div>
      <select
        value={interestArea}
        onChange={(e) => setInterestArea(e.target.value)}
        className="w-full bg-white border border-cream-dark px-4 py-3 text-sm text-navy/60 focus:outline-none focus:border-gold"
      >
        <option value="">{t("interestArea")}</option>
        <option value="citizenship">{t("interestOptions.citizenship")}</option>
        <option value="realEstate">{t("interestOptions.realEstate")}</option>
        <option value="general">{t("interestOptions.general")}</option>
      </select>
      <textarea
        required
        placeholder={common("message")}
        rows={5}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full bg-white border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
      />
      {status === "success" && (
        <p className="text-green-700 text-xs font-semibold">Mesajınız başarıyla gönderildi.</p>
      )}
      {status === "error" && (
        <p className="text-red-600 text-xs font-semibold">Mesaj gönderilirken bir hata oluştu.</p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 bg-navy text-white px-8 py-3 text-sm font-semibold tracking-wider hover:bg-navy-dark transition-colors disabled:opacity-60"
      >
        {submitting ? "Gönderiliyor..." : common("send")}
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-navy">
          <ArrowRight className="h-3 w-3" />
        </span>
      </button>
    </form>
  );
}

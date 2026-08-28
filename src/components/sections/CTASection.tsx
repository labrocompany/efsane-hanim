"use client";

type CTASectionProps = {
  title: string;
  description?: string;
  whatsappLabel: string;
  callLabel: string;
  phoneNumber: string;
  formTitle: string;
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  sendLabel: string;
};

export function CTASection({
  title,
  description,
  whatsappLabel,
  callLabel,
  phoneNumber,
  formTitle,
  nameLabel,
  emailLabel,
  phoneLabel,
  sendLabel,
}: CTASectionProps) {
  return (
    <section className="bg-navy py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div>
            <h2 className="font-serif text-3xl font-bold text-white mb-4">{title}</h2>
            {description && (
              <p className="text-white/60 text-sm leading-relaxed">{description}</p>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <a
              href={`https://wa.me/${phoneNumber.replace(/\D/g, "")}`}
              className="flex items-center justify-center gap-3 bg-green-600 text-white py-4 px-6 text-sm font-semibold tracking-wider hover:bg-green-700 transition-colors"
            >
              {whatsappLabel}
            </a>
            <a
              href={`tel:${phoneNumber.replace(/\s/g, "")}`}
              className="flex items-center justify-center gap-3 border border-gold text-gold py-4 px-6 text-sm font-semibold tracking-wider hover:bg-gold hover:text-navy transition-colors"
            >
              {callLabel} {phoneNumber}
            </a>
          </div>
          <div className="bg-gold p-6">
            <h3 className="text-navy font-serif text-lg font-bold mb-4">{formTitle}</h3>
            <form className="space-y-3">
              <input
                type="text"
                placeholder={nameLabel}
                className="w-full bg-white/90 border-0 px-4 py-3 text-sm text-navy placeholder:text-navy/50 focus:outline-none"
              />
              <input
                type="email"
                placeholder={emailLabel}
                className="w-full bg-white/90 border-0 px-4 py-3 text-sm text-navy placeholder:text-navy/50 focus:outline-none"
              />
              <input
                type="tel"
                placeholder={phoneLabel}
                className="w-full bg-white/90 border-0 px-4 py-3 text-sm text-navy placeholder:text-navy/50 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full bg-navy text-white py-3 text-sm font-semibold tracking-wider hover:bg-navy-dark transition-colors"
              >
                {sendLabel}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

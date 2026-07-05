"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { FileText, Scale, Globe, ArrowRight } from "lucide-react";

export default function HomePage() {
  const { t } = useLanguage();

  const features = [
    {
      icon: FileText,
      title: t("home.features.plan.title"),
      desc: t("home.features.plan.desc"),
    },
    {
      icon: Scale,
      title: t("home.features.legal.title"),
      desc: t("home.features.legal.desc"),
    },
    {
      icon: Globe,
      title: t("home.features.share.title"),
      desc: t("home.features.share.desc"),
    },
  ];

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-100 to-stone-50">
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgb(0 0 0) 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-stone-500">
            {t("app.name")}
          </p>
          <h1 className="mb-6 font-serif text-4xl font-medium leading-tight text-stone-900 sm:text-5xl md:text-6xl">
            {t("home.heroTitle")}
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-stone-600">
            {t("home.heroSubtitle")}
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-xl bg-stone-800 px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-stone-800/20 transition hover:bg-stone-700"
            >
              {t("home.getStarted")}
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/registry"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-8 py-3.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
            >
              {t("home.viewRegistry")}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100">
                <feature.icon className="h-5 w-5 text-stone-700" />
              </div>
              <h3 className="mb-2 font-serif text-lg font-medium text-stone-900">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-stone-600">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6">
          <p className="text-sm leading-relaxed text-stone-600">
            {t("home.modifyReminder")}
          </p>
          <p className="mt-4 text-xs text-stone-400">{t("app.disclaimer")}</p>
        </div>
      </section>
    </div>
  );
}

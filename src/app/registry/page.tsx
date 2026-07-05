"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getCountryName } from "@/lib/countries";
import type { DeathWish } from "@/lib/types";
import { User, MapPin, Calendar } from "lucide-react";

type PublishedWish = Omit<DeathWish, "userId"> & { userId?: string };

export default function RegistryPage() {
  const { t } = useLanguage();
  const [wishes, setWishes] = useState<PublishedWish[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/registry")
      .then((r) => r.json())
      .then(setWishes)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-stone-500">{t("common.loading")}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="mb-2 font-serif text-3xl font-medium text-stone-900">
        {t("registry.title")}
      </h1>
      <p className="mb-8 text-stone-600">{t("registry.subtitle")}</p>

      {wishes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 py-16 text-center">
          <p className="text-stone-600">{t("registry.empty")}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex items-center gap-3">
                {wish.publicProfile?.selfie ? (
                  <img
                    src={wish.publicProfile.selfie}
                    alt=""
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100">
                    <User className="h-5 w-5 text-stone-400" />
                  </div>
                )}
                <div>
                  <p className="font-medium text-stone-900">
                    {wish.publicProfile?.name || "Anonymous"}
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs text-stone-500">
                    {wish.publicProfile?.countryOfResidence && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} />
                        {t("registry.from", {
                          country: getCountryName(
                            wish.publicProfile.countryOfResidence
                          ),
                        })}
                      </span>
                    )}
                    {wish.publicProfile?.age && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={12} />
                        {t("registry.age", {
                          age: wish.publicProfile.age,
                        })}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="mb-3 text-xs text-stone-400">
                {getCountryName(wish.citizenship)} →{" "}
                {getCountryName(wish.countryOfDeath)}
              </p>

              {expanded === wish.id ? (
                <WishDetails wish={wish} t={t} />
              ) : (
                <p className="line-clamp-2 text-sm text-stone-600">
                  {wish.afterDeathTreatment
                    .map((o) => o.customText || o.id.replace(/_/g, " "))
                    .join(", ") || "—"}
                </p>
              )}

              <button
                onClick={() =>
                  setExpanded(expanded === wish.id ? null : wish.id)
                }
                className="mt-3 text-sm font-medium text-stone-700 hover:text-stone-900"
              >
                {expanded === wish.id
                  ? t("common.close")
                  : t("registry.viewDetails")}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WishDetails({
  wish,
  t,
}: {
  wish: PublishedWish;
  t: (key: string, params?: Record<string, string | number>) => string;
}) {
  const sections = [
    { label: t("wish.giveUp"), items: wish.giveUpCircumstances },
    { label: t("wish.afterDeath"), items: wish.afterDeathTreatment },
    { label: t("wish.belongings"), items: wish.belongingsDestination },
    { label: t("wish.money"), items: wish.moneyDestination },
    { label: t("wish.legacy"), items: wish.legacyItems },
  ];

  return (
    <div className="space-y-2 border-t border-stone-100 pt-3">
      {sections.map(
        (section) =>
          section.items.length > 0 && (
            <div key={section.label}>
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                {section.label}
              </p>
              <p className="text-sm text-stone-700">
                {section.items
                  .map((item) =>
                    item.customText
                      ? item.customText
                      : item.id.replace(/_/g, " ")
                  )
                  .join("; ")}
              </p>
            </div>
          )
      )}
    </div>
  );
}

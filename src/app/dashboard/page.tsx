"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { PublishModal } from "@/components/PublishModal";
import { generateWishPDF, generateBlankPDF } from "@/lib/pdf-generator";
import type { DeathWish } from "@/lib/types";
import { getCountryName } from "@/lib/countries";
import {
  Edit,
  Globe,
  GlobeLock,
  Download,
  Trash2,
  FileDown,
} from "lucide-react";

export default function DashboardPage() {
  const { t, dict } = useLanguage();
  const { user, apiFetch } = useAuth();
  const [wishes, setWishes] = useState<DeathWish[]>([]);
  const [loading, setLoading] = useState(true);
  const [publishId, setPublishId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    apiFetch("/api/wishes")
      .then((r) => r.json())
      .then(setWishes)
      .finally(() => setLoading(false));
  }, [user, apiFetch]);

  const handleDelete = async (id: string) => {
    if (!confirm(t("dashboard.confirmDelete"))) return;
    await apiFetch(`/api/wishes/${id}`, { method: "DELETE" });
    setWishes((w) => w.filter((wish) => wish.id !== id));
  };

  const handlePublish = async (
    id: string,
    data: {
      name?: string;
      selfie?: string;
      countryOfResidence?: string;
      age?: number;
    }
  ) => {
    const res = await apiFetch(`/api/wishes/${id}/publish`, {
      method: "POST",
      body: JSON.stringify(data),
    });
    const updated = await res.json();
    setWishes((w) => w.map((wish) => (wish.id === id ? updated : wish)));
  };

  const handleUnpublish = async (id: string) => {
    const res = await apiFetch(`/api/wishes/${id}/publish`, {
      method: "DELETE",
    });
    const updated = await res.json();
    setWishes((w) => w.map((wish) => (wish.id === id ? updated : wish)));
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
        <h1 className="mb-4 font-serif text-2xl font-medium text-stone-900">
          {t("dashboard.title")}
        </h1>
        <p className="mb-6 text-stone-600">
          Please{" "}
          <Link href="/settings" className="font-medium text-stone-800 underline">
            log in
          </Link>{" "}
          to view your death wishes.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-stone-500">{t("common.loading")}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-3xl font-medium text-stone-900">
          {t("dashboard.title")}
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => generateBlankPDF(dict)}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            <FileDown size={16} />
            {t("dashboard.downloadBlank")}
          </button>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded-lg bg-stone-800 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
          >
            {t("nav.create")}
          </Link>
        </div>
      </div>

      {wishes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 py-16 text-center">
          <p className="mb-4 text-stone-600">{t("dashboard.empty")}</p>
          <Link
            href="/create"
            className="inline-flex rounded-lg bg-stone-800 px-6 py-2.5 text-sm font-medium text-white hover:bg-stone-700"
          >
            {t("dashboard.createFirst")}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        wish.published
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {wish.published
                        ? t("dashboard.published")
                        : t("dashboard.private")}
                    </span>
                  </div>
                  <p className="text-sm text-stone-600">
                    {getCountryName(wish.citizenship)} →{" "}
                    {getCountryName(wish.countryOfDeath)}
                  </p>
                  <p className="mt-1 text-xs text-stone-400">
                    {t("dashboard.lastUpdated", {
                      date: new Date(wish.updatedAt).toLocaleDateString(),
                    })}
                  </p>
                </div>
              </div>

              <WishSummary wish={wish} t={t} />

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/create?edit=${wish.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                >
                  <Edit size={14} />
                  {t("dashboard.edit")}
                </Link>
                <button
                  onClick={() => generateWishPDF(wish, dict)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                >
                  <Download size={14} />
                  {t("dashboard.download")}
                </button>
                {wish.published ? (
                  <button
                    onClick={() => handleUnpublish(wish.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                  >
                    <GlobeLock size={14} />
                    {t("dashboard.unpublish")}
                  </button>
                ) : (
                  <button
                    onClick={() => setPublishId(wish.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                  >
                    <Globe size={14} />
                    {t("dashboard.publish")}
                  </button>
                )}
                <button
                  onClick={() => handleDelete(wish.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} />
                  {t("dashboard.delete")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {publishId && (
        <PublishModal
          onClose={() => setPublishId(null)}
          onPublish={(data) => handlePublish(publishId, data)}
        />
      )}
    </div>
  );
}

function WishSummary({
  wish,
  t,
}: {
  wish: DeathWish;
  t: (key: string) => string;
}) {
  const sections = [
    { label: t("wish.giveUp"), items: wish.giveUpCircumstances },
    { label: t("wish.afterDeath"), items: wish.afterDeathTreatment },
    { label: t("wish.belongings"), items: wish.belongingsDestination },
    { label: t("wish.money"), items: wish.moneyDestination },
    { label: t("wish.legacy"), items: wish.legacyItems },
  ];

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {sections.map(
        (section) =>
          section.items.length > 0 && (
            <div key={section.label} className="rounded-lg bg-stone-50 p-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-500">
                {section.label}
              </p>
              <p className="text-sm text-stone-700">
                {section.items
                  .map((item) =>
                    item.customText
                      ? item.customText
                      : item.id.replace(/_/g, " ")
                  )
                  .join(", ")}
              </p>
            </div>
          )
      )}
    </div>
  );
}

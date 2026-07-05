"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CountrySelect } from "./CountrySelect";
import { X, Upload } from "lucide-react";

interface PublishModalProps {
  onPublish: (data: {
    name?: string;
    selfie?: string;
    countryOfResidence?: string;
    age?: number;
  }) => Promise<void>;
  onClose: () => void;
}

export function PublishModal({ onPublish, onClose }: PublishModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [selfie, setSelfie] = useState("");
  const [countryOfResidence, setCountryOfResidence] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setSelfie(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onPublish({
        name: name || undefined,
        selfie: selfie || undefined,
        countryOfResidence: countryOfResidence || undefined,
        age: age ? Number(age) : undefined,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-xl font-medium text-stone-900">
            {t("publish.title")}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mb-6 text-sm text-stone-600">{t("publish.subtitle")}</p>
        <p className="mb-4 text-xs text-stone-400">{t("publish.optional")}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">
              {t("publish.name")}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">
              {t("publish.selfie")}
            </label>
            <div className="flex items-center gap-3">
              {selfie && (
                <img
                  src={selfie}
                  alt="Preview"
                  className="h-16 w-16 rounded-full object-cover"
                />
              )}
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-stone-300 px-4 py-2 text-sm text-stone-600 hover:border-stone-400">
                <Upload size={16} />
                {t("publish.uploadPhoto")}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <CountrySelect
            id="residence"
            label={t("publish.countryOfResidence")}
            value={countryOfResidence}
            onChange={setCountryOfResidence}
          />

          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">
              {t("publish.age")}
            </label>
            <input
              type="number"
              min={1}
              max={150}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              {t("publish.cancel")}
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
            >
              {loading ? t("create.saving") : t("publish.publishBtn")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

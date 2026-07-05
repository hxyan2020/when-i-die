"use client";

import { COUNTRIES } from "@/lib/countries";
import { useLanguage } from "@/contexts/LanguageContext";

interface CountrySelectProps {
  value: string;
  onChange: (code: string) => void;
  label: string;
  id?: string;
}

export function CountrySelect({ value, onChange, label, id }: CountrySelectProps) {
  const { t } = useLanguage();

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-stone-700">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
      >
        <option value="">{t("onboarding.selectCountry")}</option>
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.code}>
            {country.name}
          </option>
        ))}
      </select>
    </div>
  );
}

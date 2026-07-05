"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { getLegalGuidanceForPair } from "@/lib/legal-data";
import { Scale, AlertCircle } from "lucide-react";

interface LegalGuidancePanelProps {
  citizenship: string;
  countryOfDeath: string;
}

export function LegalGuidancePanel({
  citizenship,
  countryOfDeath,
}: LegalGuidancePanelProps) {
  const { t } = useLanguage();
  const guidance = getLegalGuidanceForPair(citizenship, countryOfDeath);

  const sections = [
    { key: "advanceDirectives", data: guidance.countryOfDeath.advanceDirectives },
    { key: "bodyDisposition", data: guidance.countryOfDeath.bodyDisposition },
    { key: "estateAndWill", data: guidance.countryOfDeath.estateAndWill },
    { key: "notarization", data: guidance.countryOfDeath.notarization },
    { key: "conflictRemedies", data: guidance.countryOfDeath.conflictRemedies },
    { key: "effectiveness", data: guidance.countryOfDeath.effectiveness },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <p className="text-sm text-amber-800">{t("app.disclaimer")}</p>
      </div>

      {citizenship !== countryOfDeath && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
          <h3 className="mb-2 flex items-center gap-2 font-medium text-blue-900">
            <Scale size={18} />
            {t("onboarding.crossBorder")}
          </h3>
          <p className="text-sm leading-relaxed text-blue-800">
            {guidance.crossBorder}
          </p>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <LegalCard
          title={t("onboarding.citizenshipLaws", {
            country: guidance.citizenship.countryName,
          })}
          sections={[
            { label: t("onboarding.advanceDirectives"), text: guidance.citizenship.advanceDirectives },
            { label: t("onboarding.estateAndWill"), text: guidance.citizenship.estateAndWill },
            { label: t("onboarding.notarization"), text: guidance.citizenship.notarization },
          ]}
        />
        <LegalCard
          title={t("onboarding.deathCountryLaws", {
            country: guidance.countryOfDeath.countryName,
          })}
          sections={sections.map((s) => ({
            label: t(`onboarding.${s.key}`),
            text: s.data,
          }))}
        />
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
        <h3 className="mb-2 font-medium text-stone-900">
          {t("onboarding.additionalNotes")}
        </h3>
        <p className="text-sm leading-relaxed text-stone-600">
          {guidance.countryOfDeath.additionalNotes}
        </p>
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <p className="text-sm text-emerald-800">{t("onboarding.modifyReminder")}</p>
      </div>
    </div>
  );
}

function LegalCard({
  title,
  sections,
}: {
  title: string;
  sections: { label: string; text: string }[];
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5">
      <h3 className="mb-4 font-serif text-lg font-medium text-stone-900">
        {title}
      </h3>
      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.label}>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-500">
              {section.label}
            </h4>
            <p className="text-sm leading-relaxed text-stone-700">{section.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { CountrySelect } from "@/components/CountrySelect";
import { LegalGuidancePanel } from "@/components/LegalGuidancePanel";
import { OptionWithTooltip } from "@/components/OptionWithTooltip";
import {
  GIVE_UP_OPTIONS,
  AFTER_DEATH_OPTIONS,
  BELONGINGS_OPTIONS,
  MONEY_OPTIONS,
  LEGACY_OPTIONS,
} from "@/lib/form-options";
import type { FormOption } from "@/lib/form-options";
import type { SelectedOption } from "@/lib/types";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import Link from "next/link";

type SectionKey =
  | "giveUpCircumstances"
  | "afterDeathTreatment"
  | "belongingsDestination"
  | "moneyDestination"
  | "legacyItems";

const SECTIONS: {
  key: SectionKey;
  titleKey: string;
  descKey: string;
  options: FormOption[];
}[] = [
  {
    key: "giveUpCircumstances",
    titleKey: "create.sections.giveUp.title",
    descKey: "create.sections.giveUp.desc",
    options: GIVE_UP_OPTIONS,
  },
  {
    key: "afterDeathTreatment",
    titleKey: "create.sections.afterDeath.title",
    descKey: "create.sections.afterDeath.desc",
    options: AFTER_DEATH_OPTIONS,
  },
  {
    key: "belongingsDestination",
    titleKey: "create.sections.belongings.title",
    descKey: "create.sections.belongings.desc",
    options: BELONGINGS_OPTIONS,
  },
  {
    key: "moneyDestination",
    titleKey: "create.sections.money.title",
    descKey: "create.sections.money.desc",
    options: MONEY_OPTIONS,
  },
  {
    key: "legacyItems",
    titleKey: "create.sections.legacy.title",
    descKey: "create.sections.legacy.desc",
    options: LEGACY_OPTIONS,
  },
];

export default function CreatePage() {
  const { t } = useLanguage();
  const { user, apiFetch } = useAuth();
  const router = useRouter();

  const [phase, setPhase] = useState<"onboarding" | "legal" | "form" | "done">("onboarding");
  const [citizenship, setCitizenship] = useState("");
  const [countryOfDeath, setCountryOfDeath] = useState("");
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Record<SectionKey, SelectedOption[]>>({
    giveUpCircumstances: [],
    afterDeathTreatment: [],
    belongingsDestination: [],
    moneyDestination: [],
    legacyItems: [],
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const toggleOption = useCallback(
    (sectionKey: SectionKey, optionId: string) => {
      setSelections((prev) => {
        const current = prev[sectionKey];
        const exists = current.find((o) => o.id === optionId);
        if (exists) {
          return {
            ...prev,
            [sectionKey]: current.filter((o) => o.id !== optionId),
          };
        }
        return {
          ...prev,
          [sectionKey]: [...current, { id: optionId }],
        };
      });
    },
    []
  );

  const updateCustomText = useCallback(
    (sectionKey: SectionKey, optionId: string, text: string) => {
      setSelections((prev) => ({
        ...prev,
        [sectionKey]: prev[sectionKey].map((o) =>
          o.id === optionId ? { ...o, customText: text } : o
        ),
      }));
    },
    []
  );

  const handleSave = async () => {
    if (!user) {
      router.push("/settings");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await apiFetch("/api/wishes", {
        method: "POST",
        body: JSON.stringify({
          citizenship,
          countryOfDeath,
          ...selections,
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      setPhase("done");
    } catch {
      setError(t("common.error"));
    } finally {
      setSaving(false);
    }
  };

  if (phase === "onboarding") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <h1 className="mb-2 font-serif text-3xl font-medium text-stone-900">
          {t("onboarding.title")}
        </h1>
        <p className="mb-8 text-stone-600">{t("onboarding.subtitle")}</p>

        <div className="space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <CountrySelect
            id="citizenship"
            label={t("onboarding.citizenship")}
            value={citizenship}
            onChange={setCitizenship}
          />
          <CountrySelect
            id="countryOfDeath"
            label={t("onboarding.countryOfDeath")}
            value={countryOfDeath}
            onChange={setCountryOfDeath}
          />
          <button
            disabled={!citizenship || !countryOfDeath}
            onClick={() => setPhase("legal")}
            className="w-full rounded-lg bg-stone-800 px-4 py-3 text-sm font-medium text-white hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t("onboarding.continue")}
          </button>
        </div>
      </div>
    );
  }

  if (phase === "legal") {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h1 className="mb-2 font-serif text-3xl font-medium text-stone-900">
          {t("onboarding.legalTitle")}
        </h1>
        <p className="mb-8 text-stone-600">{t("onboarding.modifyReminder")}</p>

        <LegalGuidancePanel
          citizenship={citizenship}
          countryOfDeath={countryOfDeath}
        />

        <div className="mt-8 flex gap-3">
          <button
            onClick={() => setPhase("onboarding")}
            className="flex items-center gap-1 rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            <ChevronLeft size={16} />
            {t("create.back")}
          </button>
          <button
            onClick={() => setPhase("form")}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700"
          >
            {t("create.title")}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <Check className="h-8 w-8 text-emerald-600" />
        </div>
        <h1 className="mb-2 font-serif text-2xl font-medium text-stone-900">
          {t("create.saved")}
        </h1>
        <p className="mb-8 text-stone-600">{t("onboarding.modifyReminder")}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard"
            className="rounded-lg bg-stone-800 px-6 py-3 text-sm font-medium text-white hover:bg-stone-700"
          >
            {t("nav.dashboard")}
          </Link>
          <Link
            href="/create"
            onClick={() => {
              setPhase("onboarding");
              setStep(0);
              setCitizenship("");
              setCountryOfDeath("");
              setSelections({
                giveUpCircumstances: [],
                afterDeathTreatment: [],
                belongingsDestination: [],
                moneyDestination: [],
                legacyItems: [],
              });
            }}
            className="rounded-lg border border-stone-300 px-6 py-3 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            {t("nav.create")}
          </Link>
        </div>
      </div>
    );
  }

  const currentSection = SECTIONS[step];
  const isLastStep = step === SECTIONS.length - 1;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="mb-1 text-sm text-stone-500">
          {t("create.step", { current: step + 1, total: SECTIONS.length })}
        </p>
        <h1 className="font-serif text-2xl font-medium text-stone-900">
          {t(currentSection.titleKey)}
        </h1>
        <p className="mt-2 text-stone-600">{t(currentSection.descKey)}</p>
        <p className="mt-1 text-sm text-stone-400">{t("create.selectOneOrMore")}</p>
      </div>

      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-stone-800 transition-all duration-300"
          style={{ width: `${((step + 1) / SECTIONS.length) * 100}%` }}
        />
      </div>

      <div className="space-y-3">
        {currentSection.options.map((option) => {
          const selected = selections[currentSection.key].some(
            (o) => o.id === option.id
          );
          const customText = selections[currentSection.key].find(
            (o) => o.id === option.id
          )?.customText;

          return (
            <OptionWithTooltip
              key={option.id}
              id={option.id}
              labelKey={option.labelKey}
              tooltipKey={option.tooltipKey}
              selected={selected}
              customText={customText}
              showCustomInput={option.id === "other"}
              onToggle={() => toggleOption(currentSection.key, option.id)}
              onCustomChange={(text) =>
                updateCustomText(currentSection.key, option.id, text)
              }
            />
          );
        })}
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      )}

      {!user && isLastStep && (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-800">
            Please{" "}
            <Link href="/settings" className="font-medium underline">
              {t("nav.login")}
            </Link>{" "}
            or{" "}
            <Link href="/settings" className="font-medium underline">
              {t("nav.register")}
            </Link>{" "}
            to save your death wish.
          </p>
        </div>
      )}

      <div className="mt-8 flex gap-3">
        <button
          onClick={() => (step > 0 ? setStep(step - 1) : setPhase("legal"))}
          className="flex items-center gap-1 rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          <ChevronLeft size={16} />
          {t("create.back")}
        </button>

        {isLastStep ? (
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex flex-1 items-center justify-center rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
          >
            {saving ? t("create.saving") : t("create.save")}
          </button>
        ) : (
          <button
            onClick={() => setStep(step + 1)}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700"
          >
            {t("create.next")}
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { Info } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface OptionWithTooltipProps {
  id: string;
  labelKey: string;
  tooltipKey: string;
  selected: boolean;
  customText?: string;
  onToggle: () => void;
  onCustomChange?: (text: string) => void;
  showCustomInput?: boolean;
}

export function OptionWithTooltip({
  id,
  labelKey,
  tooltipKey,
  selected,
  customText = "",
  onToggle,
  onCustomChange,
  showCustomInput = false,
}: OptionWithTooltipProps) {
  const { t } = useLanguage();
  const [showInfo, setShowInfo] = useState(false);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (infoRef.current && !infoRef.current.contains(e.target as Node)) {
        setShowInfo(false);
      }
    }
    if (showInfo) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showInfo]);

  const label = t(labelKey);
  const tooltip = t(tooltipKey);

  return (
    <div className="group relative">
      <label
        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
          selected
            ? "border-stone-800 bg-stone-50 shadow-sm"
            : "border-stone-200 bg-white hover:border-stone-300 hover:shadow-sm"
        }`}
      >
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          className="mt-0.5 h-4 w-4 rounded border-stone-300 text-stone-800 focus:ring-stone-500"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-stone-900">{label}</span>

            {/* Desktop: hover tooltip */}
            <span className="relative hidden sm:inline-flex">
              <Info
                size={14}
                className="text-stone-400 opacity-0 transition-opacity group-hover:opacity-100"
              />
              <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-64 -translate-x-1/2 rounded-lg bg-stone-800 px-3 py-2 text-xs leading-relaxed text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {tooltip}
                <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-stone-800" />
              </span>
            </span>

            {/* Mobile/App: info icon click */}
            <button
              type="button"
              className="inline-flex sm:hidden"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowInfo(!showInfo);
              }}
              aria-label="More information"
            >
              <Info size={16} className="text-stone-400" />
            </button>
          </div>

          {showCustomInput && selected && onCustomChange && (
            <textarea
              value={customText}
              onChange={(e) => onCustomChange(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              placeholder={t("create.customPlaceholder")}
              className="mt-3 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400"
              rows={3}
            />
          )}
        </div>
      </label>

      {/* Mobile info popup */}
      {showInfo && (
        <div
          ref={infoRef}
          className="absolute left-0 right-0 top-full z-30 mt-1 rounded-lg bg-stone-800 px-4 py-3 text-xs leading-relaxed text-white shadow-xl sm:hidden"
        >
          {tooltip}
        </div>
      )}
    </div>
  );
}

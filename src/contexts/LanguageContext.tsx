"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  loadTranslations,
  t as translate,
  DEFAULT_LANGUAGE,
  type LanguageCode,
} from "@/lib/i18n/config";

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  dict: Record<string, unknown>;
  t: (key: string, params?: Record<string, string | number>) => string;
  loading: boolean;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [dict, setDict] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("when-i-die-lang") as LanguageCode | null;
    if (saved) setLanguageState(saved);
  }, []);

  useEffect(() => {
    setLoading(true);
    loadTranslations(language).then((d) => {
      setDict(d);
      setLoading(false);
    });
  }, [language]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem("when-i-die-lang", lang);
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) =>
      translate(dict, key, params),
    [dict]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dict, t, loading }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

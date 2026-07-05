"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n/config";
import type { LanguageCode } from "@/lib/i18n/config";

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();
  const { user, login, register, logout, apiFetch } = useAuth();

  const [mode, setMode] = useState<"login" | "register" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
        setSuccess(t("settings.success"));
      } else if (mode === "register") {
        await register(email, password, language);
        setSuccess(t("settings.success"));
      } else {
        if (!newPassword || newPassword.length < 6) {
          setError(t("settings.passwordMismatch"));
          setLoading(false);
          return;
        }
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, newPassword }),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error);
        }
        setSuccess(t("settings.passwordChanged"));
        setMode("login");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError(t("settings.passwordMismatch"));
      return;
    }
    setLoading(true);
    try {
      const res = await apiFetch("/api/auth/reset-password", {
        method: "PUT",
        body: JSON.stringify({ newPassword }),
      });
      if (!res.ok) throw new Error("Failed");
      setSuccess(t("settings.passwordChanged"));
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError(t("common.error"));
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = async (lang: LanguageCode) => {
    setLanguage(lang);
    if (user) {
      await apiFetch("/api/auth/language", {
        method: "PUT",
        body: JSON.stringify({ language: lang }),
      });
    }
    setSuccess(t("settings.success"));
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <h1 className="mb-8 font-serif text-3xl font-medium text-stone-900">
        {t("settings.title")}
      </h1>

      {success && (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {success}
        </div>
      )}

      <section className="mb-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-lg font-medium text-stone-900">
          {t("settings.language")}
        </h2>
        <p className="mb-4 text-sm text-stone-600">
          {t("settings.languageDesc")}
        </p>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.nativeName} ({lang.name})
            </option>
          ))}
        </select>
      </section>

      {user ? (
        <section className="space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-medium text-stone-900">
              {t("settings.account")}
            </h2>
            <p className="mb-4 text-sm text-stone-600">
              {t("settings.email")}: {user.email}
            </p>
            <button
              onClick={logout}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              {t("nav.logout")}
            </button>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-medium text-stone-900">
              {t("settings.changePassword")}
            </h2>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-stone-700">
                  {t("settings.newPassword")}
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-stone-700">
                  {t("settings.confirmPassword")}
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
                />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
              >
                {t("settings.changePassword")}
              </button>
            </form>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex gap-2">
            {(["login", "register", "reset"] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  mode === m
                    ? "bg-stone-800 text-white"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {m === "login"
                  ? t("settings.loginTitle")
                  : m === "register"
                    ? t("settings.registerTitle")
                    : t("settings.resetPassword")}
              </button>
            ))}
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-700">
                {t("settings.email")}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
              />
            </div>

            {mode !== "reset" ? (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-stone-700">
                  {t("settings.password")}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
                />
              </div>
            ) : (
              <>
                <p className="text-sm text-stone-600">
                  {t("settings.resetDesc")}
                </p>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-stone-700">
                    {t("settings.newPassword")}
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
                  />
                </div>
              </>
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
            >
              {loading
                ? t("common.loading")
                : mode === "login"
                  ? t("settings.loginBtn")
                  : mode === "register"
                    ? t("settings.registerBtn")
                    : t("settings.resetPassword")}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

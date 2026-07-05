"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/create", label: t("nav.create") },
    { href: "/dashboard", label: t("nav.dashboard") },
    { href: "/registry", label: t("nav.registry") },
    { href: "/settings", label: t("nav.settings") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-800 text-sm font-serif text-white">
            W
          </span>
          <span className="font-serif text-lg font-medium text-stone-900 group-hover:text-stone-600">
            {t("app.name")}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                pathname === link.href
                  ? "bg-stone-100 font-medium text-stone-900"
                  : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="text-sm text-stone-500">{user.email}</span>
              <button
                onClick={logout}
                className="rounded-lg px-3 py-2 text-sm text-stone-600 hover:bg-stone-50"
              >
                {t("nav.logout")}
              </button>
            </>
          ) : (
            <Link
              href="/settings"
              className="rounded-lg bg-stone-800 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
            >
              {t("nav.login")}
            </Link>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-stone-600 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-lg px-3 py-2 text-sm ${
                pathname === link.href
                  ? "bg-stone-100 font-medium"
                  : "text-stone-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <button
              onClick={() => {
                logout();
                setMobileOpen(false);
              }}
              className="mt-2 block w-full rounded-lg px-3 py-2 text-left text-sm text-stone-600"
            >
              {t("nav.logout")}
            </button>
          )}
        </div>
      )}
    </header>
  );
}

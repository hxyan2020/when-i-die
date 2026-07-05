"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { Header } from "@/components/Header";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-stone-200 bg-stone-50 py-6 text-center text-xs text-stone-400">
          When I Die — End-of-life planning guidance, not legal advice.
        </footer>
      </AuthProvider>
    </LanguageProvider>
  );
}

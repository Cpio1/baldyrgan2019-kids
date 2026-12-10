"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionaries, type Dictionary } from "@/config/translations";
import type { Lang } from "@/config/types";

const STORAGE_KEY = "baldyrgan2019-lang";
const DEFAULT_LANG: Lang = "kz";

type Ctx = { lang: Lang; t: Dictionary; setLang: (lang: Lang) => void };

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // На сервере и при первой отрисовке всегда казахский — без ошибок гидрации.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    // Язык берётся только из явного выбора пользователя (localStorage), не из настроек браузера.
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "kz" || saved === "ru") setLangState(saved);
    } catch {
      /* localStorage недоступен — остаёмся на языке по умолчанию */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = dictionaries[lang].meta.htmlLang;
    document.title = dictionaries[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

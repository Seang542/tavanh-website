"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type Lang = "lo" | "en";
export type Text = { lo: string; en: string };

const DEFAULT_LANG: Lang = "lo";
const STORAGE_KEY = "lang";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: DEFAULT_LANG,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // Load the visitor's saved choice
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "lo" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

/** Shows the Lao or English text, depending on the selected language. */
export function T({ text }: { text: Text }) {
  const { lang } = useLang();
  return <>{text[lang]}</>;
}

/** The ລາວ / EN switch in the top corner. */
export function LanguageSwitch() {
  const { lang, setLang } = useLang();
  const options: { value: Lang; label: string }[] = [
    { value: "lo", label: "ລາວ" },
    { value: "en", label: "EN" },
  ];
  return (
    <div className="fixed top-4 right-4 z-50 flex rounded-full border bg-background/80 p-1 shadow-md backdrop-blur">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setLang(o.value)}
          aria-pressed={lang === o.value}
          className={cn(
            "rounded-full px-3 py-1 text-sm font-medium transition",
            lang === o.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

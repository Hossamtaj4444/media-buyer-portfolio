/**
 * i18n Architecture — Translation-ready structure.
 * Content is NOT yet translated — add translations to
 * the `translations` object below as needed.
 * Switching language updates direction (RTL/LTR) and stores preference.
 */
import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import siteConfig from "@/config/site-config";

export type Lang = "en" | "ar" | "fr" | "de" | "es";

export const LANGUAGES: { code: Lang; label: string; nativeLabel: string; rtl: boolean }[] = [
  { code: "en", label: "English",  nativeLabel: "English",  rtl: false },
  { code: "ar", label: "Arabic",   nativeLabel: "العربية",  rtl: true  },
  { code: "fr", label: "French",   nativeLabel: "Français", rtl: false },
  { code: "de", label: "German",   nativeLabel: "Deutsch",  rtl: false },
  { code: "es", label: "Spanish",  nativeLabel: "Español",  rtl: false },
];

// ─── Translation keys ────────────────────────────────────────
type Translations = {
  nav: {
    home: string; about: string; skills: string; services: string;
    portfolio: string; contact: string; resume: string;
  };
  common: {
    readMore: string; viewAll: string; download: string;
    hireMe: string; available: string; learnMore: string;
  };
};

const translations: Record<Lang, Translations> = {
  en: {
    nav: { home: "Home", about: "About Me", skills: "Skills", services: "Services", portfolio: "Portfolio", contact: "Contact", resume: "Resume" },
    common: { readMore: "Read More", viewAll: "View All", download: "Download", hireMe: "Hire Me", available: "Available for projects", learnMore: "Learn More" },
  },
  ar: {
    nav: { home: "الرئيسية", about: "عني", skills: "المهارات", services: "الخدمات", portfolio: "الأعمال", contact: "تواصل", resume: "السيرة الذاتية" },
    common: { readMore: "اقرأ المزيد", viewAll: "عرض الكل", download: "تحميل", hireMe: "وظّفني", available: "متاح للمشاريع", learnMore: "اعرف المزيد" },
  },
  fr: {
    nav: { home: "Accueil", about: "À propos", skills: "Compétences", services: "Services", portfolio: "Portfolio", contact: "Contact", resume: "CV" },
    common: { readMore: "Lire plus", viewAll: "Voir tout", download: "Télécharger", hireMe: "M'embaucher", available: "Disponible", learnMore: "En savoir plus" },
  },
  de: {
    nav: { home: "Startseite", about: "Über mich", skills: "Fähigkeiten", services: "Dienste", portfolio: "Portfolio", contact: "Kontakt", resume: "Lebenslauf" },
    common: { readMore: "Mehr lesen", viewAll: "Alle anzeigen", download: "Herunterladen", hireMe: "Einstellen", available: "Verfügbar", learnMore: "Mehr erfahren" },
  },
  es: {
    nav: { home: "Inicio", about: "Sobre mí", skills: "Habilidades", services: "Servicios", portfolio: "Portafolio", contact: "Contacto", resume: "CV" },
    common: { readMore: "Leer más", viewAll: "Ver todo", download: "Descargar", hireMe: "Contratarme", available: "Disponible", learnMore: "Saber más" },
  },
};

// ─── Context ─────────────────────────────────────────────────
type LanguageContextValue = {
  lang: Lang;
  isRTL: boolean;
  t: Translations;
  setLang: (lang: Lang) => void;
  languages: typeof LANGUAGES;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem("hm-portfolio-lang") as Lang | null;
      if (stored && ["en", "ar", "fr", "de", "es"].includes(stored)) return stored;
    } catch {}
    return siteConfig.theme.defaultLanguage;
  });

  const langMeta = LANGUAGES.find(l => l.code === lang)!;

  useEffect(() => {
    try { localStorage.setItem("hm-portfolio-lang", lang); } catch {}
    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.rtl ? "rtl" : "ltr";
  }, [lang, langMeta.rtl]);

  const setLang = (l: Lang) => setLangState(l);

  return (
    <LanguageContext.Provider value={{ lang, isRTL: langMeta.rtl, t: translations[lang], setLang, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}

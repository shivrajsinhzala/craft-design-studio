import { useState, useEffect } from 'react';
import { SUPPORTED_LANGS, getTranslation } from './translations.js';

export function getStoredLanguage() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem('cds_lang');
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  } catch {}
  return 'en';
}

export function applySiteLanguage(nextLang) {
  const lang = SUPPORTED_LANGS.includes(nextLang) ? nextLang : 'en';
  if (typeof window === 'undefined') return lang;
  try {
    localStorage.setItem('cds_lang', lang);
  } catch {}
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  const t = getTranslation(lang);
  const waTip = document.querySelector('.whatsapp-float .tooltip-text');
  if (waTip) waTip.textContent = t.whatsappTooltip;
  window.dispatchEvent(new CustomEvent('cds-lang-change', { detail: { lang } }));
  return lang;
}

export function useLanguage() {
  // Always initialize to 'en' so SSR HTML matches initial client render (zero hydration mismatch)
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const initial = getStoredLanguage();
    if (initial !== 'en') {
      setLang(initial);
    }

    const handleLangChange = (e) => {
      const next = e?.detail?.lang;
      if (next && SUPPORTED_LANGS.includes(next)) {
        setLang(next);
      } else {
        setLang(getStoredLanguage());
      }
    };

    const handleStorage = (e) => {
      if (e.key === 'cds_lang') {
        setLang(getStoredLanguage());
      }
    };

    window.addEventListener('cds-lang-change', handleLangChange);
    window.addEventListener('storage', handleStorage);
    document.addEventListener('astro:page-load', handleLangChange);

    return () => {
      window.removeEventListener('cds-lang-change', handleLangChange);
      window.removeEventListener('storage', handleStorage);
      document.removeEventListener('astro:page-load', handleLangChange);
    };
  }, []);

  return {
    lang,
    t: getTranslation(lang),
    setLanguage: applySiteLanguage,
  };
}

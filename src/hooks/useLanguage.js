import { useEffect, useState } from 'react';

/** Sayt tili. Saqlangan qiymatni index.html dagi skript <html lang> ga yozib qo'ygan. */
export function useLanguage() {
  const [lang, setLang] = useState(() => document.documentElement.lang || 'uz');

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {
      /* xotira o'chirilgan bo'lsa ham sayt ishlayveradi */
    }
  }, [lang]);

  return [lang, setLang];
}

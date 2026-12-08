import { create } from 'zustand';
import { LanguageCode } from '../types';
import { translations } from '../data/translations';

interface LangState {
  currentLang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

export const useLangStore = create<LangState>((set, get) => ({
  currentLang: (localStorage.getItem('krishikart_lang') as LanguageCode) || 'en',
  setLang: (lang: LanguageCode) => {
    localStorage.setItem('krishikart_lang', lang);
    set({ currentLang: lang });
  },
  t: (key: string) => {
    const lang = get().currentLang;
    const dictionary = translations[lang] || translations.en;
    return dictionary[key] || translations.en[key] || key;
  },
}));

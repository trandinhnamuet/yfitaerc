import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../public/locales/en.json';
import vi from '../public/locales/vi.json';

const resources = {
  en: { translation: en },
  vi: { translation: vi },
};

if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: typeof window !== 'undefined' && localStorage.getItem('selectedLanguage') ? localStorage.getItem('selectedLanguage')! : 'vi',
      fallbackLng: 'vi',
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
      supportedLngs: ['en', 'vi'],
    });
}

export default i18n;

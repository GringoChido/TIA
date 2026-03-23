import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import en from './en.json';
import es from './es.json';
import ja from './ja.json';

const deviceLanguage = getLocales()[0]?.languageCode ?? 'en';
const supportedLangs = ['en', 'es', 'ja'];
const defaultLng = supportedLangs.includes(deviceLanguage) ? deviceLanguage : 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    ja: { translation: ja },
  },
  lng: defaultLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

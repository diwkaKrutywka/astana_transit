import i18next from 'i18next';
import kz from './kz.json';
import ru from './ru.json';
import en from './en.json';

i18next.init({
  lng: 'ru',
  fallbackLng: 'kz',
  debug: false,
  resources: {
    kz: { translation: kz },
    ru: { translation: ru },
    en: { translation: en }
  }
});

export default i18next;

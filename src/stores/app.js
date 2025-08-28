import { defineStore } from "pinia";

export const useAppStore = defineStore("app", {
  state: () => ({
    language: null, // Текущий язык (kz/ru)
    currentScreen: "welcome",
    avatarSize: "large", // Размер робота
    transitioning: false, // Идет ли анимация перехода
    selectedCategory: null, // Выбранная категория врачей или услуг
    isInactiveTimer: 15000, // таймер видео неактивности
    welcomePageVideoTimer: 60000, // таймер видео на странице приветствия
    videoTimer: 10000, // таймер видео на других страницах
  }),

  getters: {
    playbackTimer() {
      if (this.currentScreen === "welcome") {
        return this.welcomePageVideoTimer;
      }
      return this.videoTimer;
    },
  },
  actions: {
    setLanguage(lang) {
      this.language = lang;
      // Сохраняем выбор языка
    },

    setScreen(screen) {
      this.currentScreen = screen;
    },

    setAvatarSize(size) {
      this.avatarSize = size;
    },

    setTransitioning(value) {
      this.transitioning = value;
    },

    setSelectedCategory(category) {
      this.selectedCategory = category;
    },

    initLanguage() {
      // Загружаем сохраненный язык
      try {
        const savedLang = localStorage.getItem("terminal-language");
        if (savedLang) {
          this.language = savedLang;
        }
      } catch (error) {
        console.error("Ошибка загрузки языка:", error);
      }
    },
  },
});

<template>
  <div
    class="bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] px-8 absolute bottom-0 left-0 right-0 z-10"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3 min-w-42">
      <!-- Кнопка назад -->
      <button
        @click="handleBack"
        class="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors "
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path 
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          ></path>
        </svg>
        <span class="text-sm">{{
          store.language === "kz"
            ? "АРТҚА"
            : store.language === "en"
            ? "BACK"
            : "НАЗАД"
        }}</span>
      </button>
    </div>
      <!-- Кнопка на главную -->
      <button
        @click="goHome"
        class="px-8 py-3 bg-[#0077B6] text-white rounded-lg font-medium hover:bg-[#005a8b] transition-colors"
      >
        <span class="text-sm">{{
          store.language === "kz"
            ? "БАСТЫ БЕТКЕ"
            : store.language === "en"
            ? "GO HOME"
            : "НА ГЛАВНУЮ"
        }}</span>
      </button>

      <!-- Язык и справка -->
      <div class="flex items-center gap-3 min-w-42">
        <button
          @click="toggleLanguage('kz')"
          class="w-12 h-12 bg-gray-100 rounded-full font-bold text-gray-700 hover:bg-gray-200 transition-colors text-sm"
        >
          KZ
        </button>

        <button
          @click="toggleLanguage('ru')"
          class="w-12 h-12 bg-gray-100 rounded-full font-bold text-gray-700 hover:bg-gray-200 transition-colors text-sm"
        >
          RU
        </button>

        <button
          @click="toggleLanguage('en')"
          class="w-12 h-12 bg-gray-100 rounded-full font-bold text-gray-700 hover:bg-gray-200 transition-colors text-sm"
        >
          EN
        </button>

        <!-- Кнопка выхода -->
        <button
          @click="handleLogout"
          class="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors text-sm"
        >
          {{ 
            store.language === "kz" 
              ? "ШЫҒУ" 
              : store.language === "en" 
              ? "LOGOUT" 
              : "ВЫХОД" 
          }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useMainData } from "../../stores/mainData.js";
import { useMainActions } from "../../stores/mainActions";
import { useAuthStore } from "../../stores/auth";
import i18next from "@/i18n";

const props = defineProps({
  onBack: {
    type: Function,
    default: null,
  },
});

const router = useRouter();
const store = useMainData();
const authStore = useAuthStore();

// Текущий язык для кнопки переключения
const oppositeLanguage = computed(() => {
  return store.language === "ru" ? "KZ" : "RU";
});

// Обработка кнопки "Назад"
const handleBack = () => {
  if (router.currentRoute.value.path === "/") {
    store.language = "";
    store.userType = "";

    return;
  } else {
    router.back();
  }
};

// Переход на главную
const goHome = () => {
  // useMainActions().resetLang()
  store.language = "";
  store.userType = "";
  router.push("/");
};

// Смена языка
const toggleLanguage = (lang) => {
  i18next.changeLanguage(lang);
  useMainActions().changeLang(lang);
};

// Выход из системы
const handleLogout = async () => {
  await authStore.logout();
  router.push('/login');
};
</script>

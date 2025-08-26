<template>
  <div v-if="store.language" class="mt-10 text-gray-500 text-2xl flex items-center w-64 ml-10 w-full">
    <span class="text-[#0077B6] font-medium"> {{ t("main") }} </span>
    <span v-if="selectedCategory" class="mx-2">/</span>
    <span v-if="selectedCategory" class="text-[#0077B6] font-medium">{{
      selectedCategory
    }}</span>
  </div>
  <div class="h-full flex flex-col items-center justify-center">
    <div class="px-8 py-6"></div>
    <!-- <div class="h-32 mb-4"></div> -->

    <div v-if="!store.language">
      <!-- Выбор языка -->
      <div class="text-center mb-12 mt-[30rem]">
        <p class="text-xl text-gray-600">
          Тілді таңдаңыз / Выберите язык / Choose Language
        </p>
      </div>
      <transition name="content-fade" appear>
        <!-- Кнопки языков -->
        <div class="flex gap-8">
          <button @click="changeLanguage('kz')"
            class="w-32 h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
            KZ
          </button>
          <button @click="changeLanguage('ru')"
            class="w-32 h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
            RU
          </button>
          <button @click="changeLanguage('en')"
            class="w-32 h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
            EN
          </button>
        </div>
      </transition>
    </div>
    <div v-if="store.language" class="text-center mb-8 mt-12 animate-item relative" style="animation-delay: 200ms">

      <div v-if="currentLang === 'ru'">
        <p class="text-3xl text-gray-700">Выберите</p>
        <p class="text-3xl text-gray-700">
          <span class="text-[#0077B6] font-bold"> тип пользователя </span>
        </p>
      </div>

      <div v-else-if="currentLang === 'en'">
        <p class="text-3xl text-gray-700">Choose</p>
        <p class="text-3xl text-gray-700">
          <span class="text-[#0077B6] font-bold"> user type </span>
        </p>
      </div>

      <div v-else>
        <p class="text-3xl text-gray-700">
          <span class="text-[#0077B6] font-bold"> Пайдаланушы </span>
        </p>
        <p class="text-3xl text-gray-700">
          түрін таңдаңыз
        </p>
      </div>
    </div>
    <transition name="content-fade" appear>
      <div v-if="
        (store.language && !store.userType) ||
        store.userType === 'individual_entity'
      " class="flex flex-col items-center gap-8 mt-12">
        <button @click="useMainActions().setUserType('individual_entity')"
          class="p-10 w-full h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
          {{ t("individual_entity") }}
        </button>
        <button @click="useMainActions().setUserType('legal_entity')"
          class="p-10 w-full h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
          {{ t("legal_entity") }}
        </button>
      </div>
      <div v-else-if="store.userType && store.userType !== 'individual_entity'"
        class="flex flex-col items-center gap-8 mt-12">
        <button @click="useMainActions().setUserType('gov_institutions')"
          class="p-10 w-full h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
          {{ t("gov_institutions") }}
        </button>
        <button @click="useMainActions().setUserType('individual_entrepreneur')"
          class="p-10 w-full h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
          {{ t("individual_entrepreneur") }}
        </button>
        <button @click="useMainActions().setUserType('JSC/LLP')"
          class="p-10 w-full h-32 bg-[#0077B6] text-white text-3xl font-bold rounded-full hover:bg-[#005a8b] transition-all shadow-lg active:scale-95">
          {{ t("JSC/LLP") }}
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import i18next from "@/i18n";
import { useMainActions } from "../stores/mainActions";
import { useMainData } from "../stores/mainData";
import { useAppStore } from '../stores/app'

const currentLang = ref(i18next.language);
const store = useMainData();
const appStore = useAppStore()
const t = ref((key, options) => i18next.t(key, options));

const updateTranslations = () => {
  t.value = (key, options) => i18next.t(key, options);
  currentLang.value = i18next.language;
};

const changeLanguage = (lang) => {
  i18next.changeLanguage(lang);
  useMainActions().changeLang(lang);
  appStore.setLanguage(lang)
};

onMounted(() => {
  i18next.on("languageChanged", updateTranslations);
});

onBeforeUnmount(() => {
  i18next.off("languageChanged", updateTranslations);
});
</script>
<style scoped>
.content-fade-enter-active {
  transition: opacity 0.5s ease;
}

.content-fade-enter-from {
  opacity: 0;
}

.animate-item {
  animation: slideIn 0.5s ease-out forwards;
  opacity: 0;
}

@keyframes slideIn {
  from {
    transform: translateY(30px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Фиксированные размеры */
.h-full {
  height: 100%;
  max-height: 1920px;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  position: relative;
}

/* Скроллбар */
.overflow-y-auto {
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e0 #f7fafc;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 8px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f7fafc;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: #cbd5e0;
  border-radius: 4px;
}

/* Анимации */
.content-fade-enter-active {
  transition: opacity 0.5s ease;
}

.content-fade-enter-from {
  opacity: 0;
}

.animate-item {
  animation: slideIn 0.5s ease-out forwards;
  opacity: 0;
}

@keyframes slideIn {
  from {
    transform: translateY(20px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>

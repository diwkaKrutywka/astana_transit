<template>
  <div>
    <div class="mt-10 text-gray-500 text-2xl flex items-center w-64 ml-10 w-full">
      <span> {{ t("main") }} </span>
      <span class="mx-2">/</span>
      <span class="text-[#0077B6] font-medium"> {{ t("appeals") }} </span>
      <span v-if="selectedCategory" class="mx-2">/</span>
      <span v-if="selectedCategory" class="text-[#0077B6] font-medium">{{
        selectedCategory
      }}</span>
    </div>


    <div v-if="currentLang === 'ru'" class="text-center">
      <div class="text-center mb-8 mt-20 animate-item" style="animation-delay: 200ms">

        <p class="text-6xl text-gray-700">Чтобы узнать перечень документов</p>
        <p class="text-6xl text-gray-700">
          <span class="text-[#0077B6] font-bold"> выберите обращение </span>
        </p>
      </div>
    </div>

    <div v-else-if="currentLang === 'en'" class="text-center">
      <div class="text-center mb-8 mt-20 animate-item" style="animation-delay: 200ms">

        <p class="text-6xl text-gray-700">
          To find out the list of documents</p>
        <p class="text-6xl text-gray-700">
          <span class="text-[#0077B6] font-bold"> select the request </span>
        </p>
      </div>

    </div>

    <div v-else class="text-center">
      <div class="text-center mb-8 mt-20 animate-item" style="animation-delay: 200ms">

        <p class="text-6xl text-gray-700">
          Құжаттардың тізімін білу үшін
        </p>
        <p class="text-6xl text-gray-700">
          <span class="text-[#0077B6] font-bold">
            сұрауды таңдаңыз
          </span>
        </p>
      </div>
    </div>

    <transition name="content-fade" appear>
      <div class="flex flex-col gap-y-1 space-y-3 max-w-4xl mx-auto max-h-[100rem] overflow-scroll scroll-container">
        <div v-for="appeal in store.selectedUserTypeData" :key="appeal.id" class="w-full p-5">
          <!-- Кнопка обращения -->
          <button @click="selectAppeal(appeal)"
            class="p-10 w-full bg-[#0077B6] text-white text-2xl font-medium rounded-full hover:bg-[#005a8b] transition-all shadow-md uppercase animate-item"
            :class="{ 'rounded-b-none': store.selectedAppeal?.id === appeal.id && store.selectedAppeal.documents.length > 0 }">
            {{ appeal.title }}
          </button>

          <!-- Аккордион с документами -->
          <transition name="accordion" @enter="onEnter" @after-enter="onAfterEnter" @leave="onLeave"
            @after-leave="onAfterLeave">
            <div v-if="store.selectedAppeal?.id === appeal.id && store.selectedAppeal.documents.length > 0"
              class="bg-white border-2 border-[#0077B6] border-t-0 rounded-b-6xl shadow-md overflow-hidden">
              <div class="p-6">
                <div class="print-section" id="print-section">
                  <div class="print-section-title">
                    <p class="appealTitle">
                      {{ store.selectedAppeal.title }}
                    </p>
                  </div>

                  <ul>
                    <li v-for="(document, index) in store.selectedAppeal.documents" :key="index" class="appealDocument">
                      <span>- {{ document }}</span>
                    </li>
                  </ul>
                </div>
                <div class="text-right mt-6">
                  <button @click="print()" class="
                    bg-[#0077B6] text-white text-xl font-medium rounded-full
                     hover:bg-[#005a8b] transition-all shadow-md uppercase py-5 px-10 ">
                    печать
                  </button>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import i18next from "@/i18n";
import { useMainActions } from "../stores/mainActions";
import { useMainData } from "../stores/mainData";
import { useRouter } from "vue-router";

const currentLang = ref(i18next.language);

const t = ref((key, options) => i18next.t(key, options));

const router = useRouter();
const store = useMainData();
const mainActions = useMainActions();

const selectAppeal = (appeal) => {
  useMainActions().setSelectedAppeal(appeal)
  // router.push({ name: "appealDetails", params: { id: appeal.id } });
};

const updateTranslations = () => {
  t.value = (key, options) => i18next.t(key, options);
  currentLang.value = i18next.language;
};
const print = () => {
  // Здесь можно добавить логику для печати документа
  // const pxHeight = document.getElementById('print-section').offsetHeight;
  // const mmHeight = pxHeight / 3.7795;

  // console.log(`Высота блока: ${pxHeight}px ≈ ${mmHeight.toFixed(2)} мм`);

  window.print();
};
onMounted(() => {
  useMainActions().getAppeals();
  i18next.on("languageChanged", updateTranslations);
});

onBeforeUnmount(() => {
  i18next.off("languageChanged", updateTranslations);
});
</script>
<style>
/* Контейнер с прокруткой */
.scroll-container {

  overflow-y: auto;
}

/* Ширина полосы прокрутки */
.scroll-container::-webkit-scrollbar {
  width: 10px;
}

/* Фон дорожки */
.scroll-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

/* Сам ползунок */
.scroll-container::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #0077B6);
  border-radius: 10px;
}

/* При наведении */
.scroll-container::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #ff5c5c, #ff0000);
}

.print-section {
  display: block;
}

.print-section-title {
  display: none;
}

/* Print styles */
/* Print styles для чекового принтера */
@media print {

  /* Настройки страницы для чековой ленты */
  @page {
    size: 80mm auto;
    /* Ширина чековой ленты 80мм, высота автоматическая */
    margin: 2mm;
    /* Минимальные отступы */
  }

  /* Сброс базовых стилей */
  html,
  body {
    width: 100% !important;
    height: auto !important;
    overflow: visible !important;
    background: white !important;
    font-family: Arial, sans-serif !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  /* Скрыть всё кроме print-section и его дочерних элементов */
  body * {
    visibility: hidden !important;
  }

  /* Показать только print-section и всё что внутри */
  .print-section,
  .print-section * {
    visibility: visible !important;
  }

  /* Стили для print-section */
  .print-section {
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 76mm !important;
    /* Чуть меньше ширины ленты для отступов */
    margin: 0 !important;
    padding: 2mm !important;
    font-size: 12px !important;
    color: black !important;
    background: white !important;
    line-height: 1.4 !important;
  }

  /* Заголовок обращения */
  .print-section .appealTitle {
    font-size: 14px !important;
    font-weight: bold !important;
    margin-bottom: 3mm !important;
    word-wrap: break-word !important;
    text-align: left !important;
    color: black !important;
  }

  /* Заголовок "Необходимые документы" - скрыть его */
  .print-section h3,
  .print-section .print-section-outer {
    display: none !important;
  }

  /* Список документов */
  .print-section ul {
    margin: 0 !important;
    padding: 0 !important;
    list-style: none !important;
  }

  .print-section li {
    margin: 1mm 0 !important;
    padding: 0 !important;
    font-size: 11px !important;
    line-height: 1.3 !important;
    word-wrap: break-word !important;
    color: black !important;
  }

  /* Текст документа */
  .print-section .appealDocument span {
    font-size: 11px !important;
    color: black !important;
    display: block !important;
  }

  /* Заголовок показывать только при печати */
  .print-section-title {
    display: block !important;
  }

  /* Принудительный чёрно-белый режим */
  .print-section * {
    -webkit-print-color-adjust: exact !important;
    color: black !important;
    background: white !important;
  }

  /* Отключаем переносы страниц внутри элементов */
  .print-section * {
    page-break-inside: avoid !important;
  }

  /* Убрать цветные акценты */
  .print-section .text-\[#0077B6\] {
    color: black !important;
  }

  /* Разделитель между заголовком и списком */
  .print-section .appealTitle::after {
    content: "";
    display: block;
    border-bottom: 1px solid black;
    margin: 2mm 0;
  }
}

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

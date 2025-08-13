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
    <div class="text-center mb-8 mt-50 animate-item" style="animation-delay: 200ms">
      <p class="text-6xl text-gray-700">Чтобы узнать перечень документов</p>
      <p class="text-6xl text-gray-700">
        <span class="text-[#0077B6] font-bold"> выберите обращение </span>
      </p>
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
                  <div class="mb-10 print-section-title">

                    <p class="text-3xl text-black-700 appealTitle">
                      <span class="appealTitle text-[#0077B6] font-bold break-words max-w-[600px]"> {{
                        store.selectedAppeal.title
                      }}</span>
                    </p>
                  </div>
                  <h3 class=" text-4xl font-semibold text-[#0077B6] mb-4 print-section-outer ">Необходимые
                    документы:</h3>
                  <ul class="space-y-2">
                    <li v-for="(document, index) in store.selectedAppeal.documents" :key="index"
                      class="appealDocument flex items-start text-black-700  break-words max-w-[600px]">

                      <span class="text-3xl">- {{ document }} </span>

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

const t = ref((key, options) => i18next.t(key, options));

const router = useRouter();
const store = useMainData();
const mainActions = useMainActions();

const selectAppeal = (appeal) => {
  useMainActions().setSelectedAppeal(appeal)
  // router.push({ name: "appealDetails", params: { id: appeal.id } });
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
@media print {
  @page {
    size: 10mm auto;
    /* ширина 80 мм, высота по контенту */
    margin: 0;
  }

  /* #print-section {
    max-height: 324px;
    overflow: hidden !important;
  } */

  .print-section-title {
    display: block;
  }

  .print-section-outer {
    display: none !important;
  }

  @page {
    margin: 0;
    size: auto;
  }

  .logoWrapper {
    margin-top: 0;
    position: absolute;
    top: 10px;
    right: 10px;
  }

  .logoInner {
    /* margin-right: 25px; */
  }

  /* Hide URL and other print elements */
  body {
    -webkit-print-color-adjust: exact;
  }

  /* Hide everything */
  * {
    visibility: hidden;
  }

  #logo,
  #logo * {
    bottom: 40 !important;
    position: relative;
    display: none;
    visibility: hidden;
  }

  /* Show only the print section */
  .print-section,
  .print-section * {
    display: block !important;
    visibility: visible;
  }

  /* Position it properly */
  .print-section {
    position: absolute;
    left: 50px;
    top: 10px;
    display: block !important;
    width: 100%;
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

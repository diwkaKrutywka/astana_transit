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
    <div
      class="text-center mb-8 mt-20 animate-item"
      style="animation-delay: 200ms"
    >
      <p class="text-3xl text-gray-700">Чтобы узнать перечень документов</p>
      <p class="text-3xl text-gray-700">
        <span class="text-[#0077B6] font-bold"> выберите обращение </span>
      </p>
    </div>
    <transition name="content-fade" appear>
      <div
        class="flex flex-col gap-y-1 space-y-3 max-w-2xl mx-auto max-h-[50rem] overflow-scroll"
      >
        <button
          v-for="appeal in store.selectedUserTypeData"
          @click="selectAppeal(appeal)"
          :key="appeal.id"
          class="p-10 w-full bg-[#0077B6] text-white text-xl font-medium rounded-full hover:bg-[#005a8b] transition-all shadow-md uppercase animate-item"
        >
          {{ appeal.title }}
        </button>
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
  router.push({ name: "appealDetails", params: { id: appeal.id } });
};

onMounted(() => {
  useMainActions().getAppeals();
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

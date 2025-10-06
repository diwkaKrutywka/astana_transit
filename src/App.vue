<template>
  <div>
    <div class="mt-32 logoWrapper">
      <div class="m-auto w-max full-height relative logoInner" :class="{ 'top-160': isMainPage }" id="logo">
        <img src="./assets/logo.png " alt="" />
      </div>
    </div>

    <transition :name="transitionName" mode="out-in">
      <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view>
    </transition>

    <FooterNavigation v-if="showFooter" />

    <InactivityModal :is-visible="showInactivityModal" @close="handleInactivityModalClose" />
  </div>
</template>
<script setup>
import { computed, watch, onMounted, ref } from "vue";
import { useMainData } from "./stores/mainData";
import { useAppStore } from "./stores/app";
import { useAuthStore } from "./stores/auth";
import FooterNavigation from "./components/mainPage/FooterNavigation.vue";
import { useRouter } from "vue-router";
import { useRoute } from "vue-router";
import { useInactivity } from './components/composables/useInactivity'
import InactivityModal from "./components/InactivityModal.vue";

const store = useMainData();
const appStore = useAppStore();
const authStore = useAuthStore();


const router = useRouter();
const route = useRoute();

const isMainPage = computed(() => {
  return !store.language
});

const { isInactive, resetInactivity, startTracking } = useInactivity(appStore.isInactiveTimer) // 15 секунд

const showInactivityModal = ref(false)

const showFooter = computed(() => {
  return store.language ? true : false;
});
// Показываем окно при неактивности
watch(isInactive, (value) => {

  if (value && store.language) {
    showInactivityModal.value = true
  }
})
watch(() => store.language, (val) => {
  if (val) {
    startTracking(); // ← запускаем отслеживание один раз
  }
}, { immediate: true });

// Закрытие окна неактивности
const handleInactivityModalClose = () => {
  showInactivityModal.value = false
  resetInactivity()
}
onMounted(() => {
  // Инициализируем аутентификацию
  authStore.restoreAuthData();
  
  if (store.language === "") {
    router.push("/");
  }
  useMainData();
});
</script>

<style>
/* Размеры терминала */
#app {
  width: 100%;
  overflow: hidden;
  height: 100vh;
  max-width: 100vw;
  max-height: 100vh;
  margin: 0 auto;
  position: relative;
  background: #ffffff;
  display: flex;
  flex-direction: column;
}

.content-area {
  flex: 1;
  overflow: hidden;
  position: relative;
}
</style>

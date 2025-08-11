<template>
  <div>
    <div class="mt-32">
      <div class="m-auto w-max full-height relative" :class="{ 'top-160': isMainPage }" id="logo">
        <img src="./assets/logo.png " alt="" />
      </div>
    </div>
    
    <router-view v-slot="{ Component, route }">
      <transition name="fade" mode="out-in">
        <keep-alive>
          <component :is="Component" :key="route.path" />
        </keep-alive>
      </transition>
    </router-view>

    <FooterNavigation v-if="showFooter" />
  </div>
</template>
<script setup>
import { computed, watch, onMounted } from "vue";
import { useMainData } from "@/stores/mainData.js";
import FooterNavigation from "./components/mainPage/FooterNavigation.vue";
import { useRouter } from "vue-router";

const store = useMainData();
const router = useRouter();

const isMainPage = computed(() => {
  return !store.language
});
const showFooter = computed(() => {
  return store.language ? true : false;
});

onMounted(() => {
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
